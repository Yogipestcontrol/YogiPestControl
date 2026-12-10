import { NextResponse } from "next/server";
import { contactLeadEmail, contactConfirmationEmail } from "@/lib/email-templates";
import {
  checkSpam,
  escapeFields,
  escapeHtml,
  isRateLimited,
  isValidEmail,
  sendConfirmation,
  sendLeadNotification,
  subjectSafe,
} from "@/lib/leads";
import { forwardLeadToOffice } from "@/lib/office-intake";
import { describeLeadSource, leadChannel, sanitizeLeadSource } from "@/lib/lead-source";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, service, _hp, _t } = body;
    const source = body.source === "free-inspection" ? "free-inspection" : "contact";
    // The free-inspection landing page only requires name + phone.
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message =
      body.message || (source === "free-inspection" ? "Free inspection request (no details given)." : "");

    const address = typeof body.address === "string" ? body.address.trim() : "";
    const zip = typeof body.zip === "string" ? body.zip.trim() : "";
    // Free-inspection requests need the service address; on /contact it's optional.
    const needsAddress = source === "free-inspection";
    const addressOk = needsAddress ? address.length >= 5 && /^\d{5}$/.test(zip) : !zip || /^\d{5}$/.test(zip);

    if (!name || !phone || !message || !addressOk || (source === "contact" && !isValidEmail(email))) {
      return NextResponse.json(
        { error: "Name, a valid email, phone, and message are required" },
        { status: 400 }
      );
    }
    const hasEmail = isValidEmail(email);

    if (isRateLimited(request)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const verdict = checkSpam({
      honeypot: _hp,
      startedAt: _t,
      message: String(body.message || ""),
      extra: `${name} ${email}`,
    });
    if (verdict === "drop") return NextResponse.json({ success: true });

    const timestamp = new Date().toLocaleString("en-US", {
      timeZone: "America/Los_Angeles",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const safe = escapeFields({ name, email: email || "(not provided)", phone, service: service || "", message });
    const fullAddress = address ? `${address}${zip ? `, CA ${zip}` : ""}` : zip ? `ZIP ${zip}` : "";
    const mapsUrl = address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`
      : "";
    const flag = verdict === "suspect" ? "[Possible spam, please check] " : "";
    const leadSource = sanitizeLeadSource(body.leadSource);
    const kind = source === "free-inspection" ? "Free Inspection Request" : "Contact Lead";

    await sendLeadNotification({
      subject: `${flag}New ${kind}: ${subjectSafe(name)}`,
      html: contactLeadEmail({
        ...safe,
        address: escapeHtml(fullAddress),
        mapsUrl,
        timestamp,
        foundVia: escapeHtml(describeLeadSource(leadSource)),
      }),
      replyTo: hasEmail ? email : undefined,
    });

    if (verdict === "ok" && hasEmail) {
      await sendConfirmation({
        to: email,
        subject: "We received your message — Yogis Pest Control",
        html: contactConfirmationEmail({ name: safe.name }),
      });
    }

    forwardLeadToOffice({
      source: source === "free-inspection" ? "free_inspection" : "contact",
      name: String(name),
      email: hasEmail ? email : null,
      phone: String(phone),
      address: address || null,
      zip: zip || null,
      pest: typeof service === "string" && service ? service : null,
      message: `${flag}${message}`.trim() || null,
      leadSource: { ...leadSource, channel: leadChannel(leadSource) },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to submit form" },
      { status: 500 }
    );
  }
}
