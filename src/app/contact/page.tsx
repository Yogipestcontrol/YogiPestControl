"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone, MessageSquare, Mail, Clock, MapPin, CheckCircle, Loader2 } from "lucide-react";
import { SITE_CONFIG, SERVICES } from "@/lib/constants";
import { heroImages } from "@/lib/images";
import { trackContactFormSubmit, trackPhoneClick, trackTextClick } from "@/lib/analytics";
import { smsHref } from "@/lib/sms";
import { useFormGuard } from "@/components/FormGuard";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: SITE_CONFIG.phone,
    href: SITE_CONFIG.phoneTel,
    detail: "Call or text, 7 days a week",
    onClick: () => trackPhoneClick("contact_page"),
  },
  {
    icon: MessageSquare,
    label: "Text a Photo",
    value: "Text Yobani",
    href: smsHref(),
    detail: "Send a photo of the pest, droppings or damage from your phone",
    onClick: () => trackTextClick("contact_page"),
  },
  {
    icon: Mail,
    label: "Email",
    value: SITE_CONFIG.email,
    href: `mailto:${SITE_CONFIG.email}`,
    detail: "Yobani reads every message himself",
  },
  {
    icon: Clock,
    label: "Hours",
    value: SITE_CONFIG.hours,
    href: null,
    detail: "Including weekends & holidays",
  },
  {
    icon: MapPin,
    label: "Based In",
    value: SITE_CONFIG.addressLine,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE_CONFIG.addressLine)}`,
    detail: "We come to you. No storefront visits.",
  },
  {
    icon: MapPin,
    label: "Service Area",
    value: "Orange County and southeast Los Angeles County",
    href: "/areas-we-serve",
    detail: "Every Orange County city plus Long Beach to Diamond Bar",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    zip: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const { guard, honeypot } = useFormGuard();

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, ...guard }),
      });
      if (!res.ok) throw new Error("Failed");
      trackContactFormSubmit(formData.service);
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", address: "", zip: "", service: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary section-divider">
        <Image
          src={heroImages.contact}
          alt=""
          fill
          className="object-cover opacity-35"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/65 to-primary/50" />
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 text-center sm:pb-32 sm:pt-20">
          <h1 className="mb-4 text-4xl font-extrabold text-white sm:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70">
            Have a pest problem? Get in touch and Yobani will get back to you.
            Free inspections, 7 days a week.
          </p>
        </div>
      </section>

      {/* Contact Form + Sidebar */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Form */}
            <div className="lg:col-span-2">
              <h2 className="mb-2 text-2xl font-bold text-foreground">
                Send Us a Message
              </h2>
              <p className="mb-8 text-muted">
                Fill out the form below and we&apos;ll get back to you within 30
                minutes during business hours.
              </p>

              {status === "success" ? (
                <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center dark:border-green-800 dark:bg-green-950">
                  <CheckCircle className="mx-auto mb-4 h-12 w-12 text-green-600" />
                  <h3 className="mb-2 text-xl font-bold text-green-800 dark:text-green-200">Message Sent!</h3>
                  <p className="text-green-700 dark:text-green-300">
                    We&apos;ll get back to you within 30 minutes during business hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-4 text-sm font-medium text-primary hover:text-primary-light"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-6">
                  {honeypot}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder="John Smith"
                        className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="john@example.com"
                        className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="(714) 555-0123"
                        className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pest"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Pest Type
                      </label>
                      <select
                        id="pest"
                        value={formData.service}
                        onChange={(e) => updateField("service", e.target.value)}
                        className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="">Select a pest type</option>
                        {SERVICES.map((s) => (
                          <option key={s.slug} value={s.slug}>
                            {s.name}
                          </option>
                        ))}
                        <option value="other">Other / Not Sure</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label htmlFor="address" className="mb-1.5 block text-sm font-medium text-foreground">
                        Property Address <span className="font-normal text-muted">(optional, helps us quote faster)</span>
                      </label>
                      <input
                        id="address"
                        type="text"
                        autoComplete="street-address"
                        value={formData.address}
                        onChange={(e) => updateField("address", e.target.value)}
                        placeholder="123 Main St, Apt 4"
                        className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="zip" className="mb-1.5 block text-sm font-medium text-foreground">
                        ZIP Code
                      </label>
                      <input
                        id="zip"
                        type="text"
                        inputMode="numeric"
                        autoComplete="postal-code"
                        maxLength={5}
                        value={formData.zip}
                        onChange={(e) => updateField("zip", e.target.value.replace(/\D/g, ""))}
                        placeholder="92780"
                        className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder="Tell us about your pest problem, property type, and preferred service time..."
                      className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-sm text-red-600">
                      Something went wrong sending your message. Please call us at{" "}
                      <a href={SITE_CONFIG.phoneTel} className="font-semibold underline">{SITE_CONFIG.phone}</a>.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-primary-light hover:shadow-lg disabled:opacity-50"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" /> Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">
                Contact Information
              </h2>
              {contactInfo.map(({ icon: Icon, label, value, href, detail, onClick }) => (
                <div
                  key={label}
                  className="rounded-xl border border-border bg-surface p-6 transition-shadow hover:shadow-md"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mb-1 text-sm font-semibold text-foreground">
                    {label}
                  </h3>
                  {href ? (
                    <a
                      href={href}
                      onClick={onClick}
                      className="inline-flex min-h-11 items-center text-base font-medium text-primary hover:text-primary-light"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-base font-medium text-foreground">{value}</p>
                  )}
                  <p className="mt-1 text-xs text-muted">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="bg-surface-alt py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl">
              Our Service Area
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted">
              Based in Santa Ana, serving Orange County and southeast Los Angeles County.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border">
            <iframe
              title={`Yogis Pest Control, ${SITE_CONFIG.addressLine}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE_CONFIG.addressLine)}&z=10&output=embed`}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
