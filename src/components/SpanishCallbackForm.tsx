"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle, Loader2, Phone } from "lucide-react";
import { SITE_CONFIG, SERVICES, SERVICE_CITIES, type ServiceCounty } from "@/lib/constants";
import { trackBookingFormSubmit } from "@/lib/analytics";
import { useFormGuard } from "@/components/FormGuard";

/**
 * Spanish version of the short callback form (see FreeInspectionForm). Used on /es.
 * Sends the same four answers to /api/booking with language "es", so Yobani's lead
 * email and office inbox say "Customer prefers Spanish". No optional details step:
 * Yobani sorts out the address and time on the phone.
 */

const COUNTY_ES: Record<ServiceCounty, string> = {
  Orange: "Condado de Orange",
  "Los Angeles": "Condado de Los Angeles",
};

const CITY_GROUPS = (["Orange", "Los Angeles"] as ServiceCounty[]).map((county) => ({
  label: COUNTY_ES[county],
  cities: SERVICE_CITIES.filter((c) => c.county === county).sort((a, b) => a.name.localeCompare(b.name)),
}));

// Everyday Spanish for each service. Values sent to the API stay the English slugs.
const PEST_ES: Partial<Record<string, string>> = {
  "rodent-control": "Ratas o ratones",
  "wildlife-trapping": "Mapaches, zorrillos, tlacuaches o ardillas",
  "attic-cleanout": "Limpieza del ático",
  "exclusion-repairs": "Tapar por donde entran las ratas",
  "cockroach-control": "Cucarachas",
  "ant-control": "Hormigas",
  "wasp-control": "Avispas",
  "bee-removal": "Abejas o panal",
  "mosquito-control": "Mosquitos",
  "fly-control": "Moscas",
  "spider-control": "Arañas",
  "tick-flea-treatment": "Pulgas o garrapatas",
  "bed-bug-treatment": "Chinches de cama",
  "dead-animal-removal": "Animal muerto",
  "gopher-control": "Tuzas",
  "commercial-pest-control": "Negocio (restaurante, oficina, bodega)",
};

const PEST_OPTIONS = [
  ...SERVICES.filter((s) => PEST_ES[s.slug]).map((s) => ({ slug: s.slug, name: PEST_ES[s.slug] as string })),
  ...SERVICES.filter((s) => !PEST_ES[s.slug]).map((s) => ({ slug: s.slug, name: s.name })),
];

// Fixed light colors: the form sits on a white card in the /es page's cream section,
// styled like the English home page, so it must not follow the dark theme toggle.
const inputClass =
  "min-h-12 w-full rounded-lg border border-[#10201A]/20 bg-white px-4 py-3 text-base text-[#10201A] placeholder:text-[#10201A]/70 focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25";
const labelClass = "mb-1.5 block text-sm font-semibold text-[#10201A]";

type Fields = { name: string; phone: string; city: string; pestType: string; notes: string };
const EMPTY: Fields = { name: "", phone: "", city: "", pestType: "", notes: "" };

const phoneDigits = (v: string) => v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");

export function SpanishCallbackForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const { guard, honeypot } = useFormGuard();

  const set = (field: keyof Fields, value: string) => setF((prev) => ({ ...prev, [field]: value }));

  const canSend =
    f.name.trim() !== "" &&
    phoneDigits(f.phone).length >= 10 &&
    f.city !== "" &&
    (f.pestType !== "" || f.notes.trim() !== "");

  // Plain-language list of what is still missing, shown under the disabled button.
  const missing = [
    f.name.trim() === "" && "su nombre",
    phoneDigits(f.phone).length < 10 && "un teléfono de 10 números",
    f.city === "" && "su ciudad",
    f.pestType === "" && f.notes.trim() === "" && "el problema",
  ].filter(Boolean) as string[];
  const missingText =
    missing.length > 1 ? `${missing.slice(0, -1).join(", ")} y ${missing[missing.length - 1]}` : missing[0];

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSend || status === "loading") return;
    setStatus("loading");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, ...guard, stage: "callback", form: "book", language: "es" }),
      });
      if (!res.ok) throw new Error("Failed");
      trackBookingFormSubmit({ pestType: f.pestType || "not-given", city: f.city, form: "callback_es" });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const callLink = (
    <a href={SITE_CONFIG.phoneTel} className="font-semibold text-[#1B4332] underline underline-offset-4">
      {SITE_CONFIG.phone}
    </a>
  );

  if (status === "sent") {
    return (
      <div className="text-center" role="status">
        <CheckCircle className="mx-auto mb-4 h-12 w-12 text-[#1B4332]" aria-hidden="true" />
        <h3 className="mb-2 text-2xl font-bold text-[#10201A]">Listo. Yobani le llamará para fijar una hora.</h3>
        <p className="text-sm text-[#10201A]/75">
          Le va a llamar al {f.phone}. ¿Quiere hablar antes? Llame al {callLink}.
        </p>
      </div>
    );
  }

  return (
    <form
      name="callback-es"
      lang="es"
      aria-label="Pida que Yobani le llame para una inspección gratuita"
      noValidate
      onSubmit={send}
      className="relative flex flex-col gap-5"
    >
      {honeypot}
      <div>
        <label htmlFor="es-name" className={labelClass}>Nombre *</label>
        <input
          id="es-name"
          name="name"
          type="text"
          required
          maxLength={100}
          autoComplete="name"
          value={f.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="María López"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="es-phone" className={labelClass}>Teléfono *</label>
        <input
          id="es-phone"
          name="phone"
          type="tel"
          required
          maxLength={30}
          autoComplete="tel"
          inputMode="tel"
          value={f.phone}
          onChange={(e) => set("phone", e.target.value)}
          placeholder="(714) 555-0123"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="es-city" className={labelClass}>Ciudad *</label>
        <select
          id="es-city"
          name="city"
          required
          autoComplete="address-level2"
          value={f.city}
          onChange={(e) => set("city", e.target.value)}
          className={inputClass}
        >
          <option value="" disabled>Escoja su ciudad</option>
          {CITY_GROUPS.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.cities.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
        <p className="mt-1.5 text-sm text-[#10201A]/70">¿No ve su ciudad? Llame al {callLink} y pregunte.</p>
      </div>
      <div>
        <label htmlFor="es-pest" className={labelClass}>¿Qué problema tiene? *</label>
        <select
          id="es-pest"
          name="pestType"
          autoComplete="off"
          value={f.pestType}
          onChange={(e) => set("pestType", e.target.value)}
          className={inputClass}
        >
          <option value="">Escoja uno, o cuéntenos abajo</option>
          {PEST_OPTIONS.map((p) => (
            <option key={p.slug} value={p.slug}>{p.name}</option>
          ))}
          <option value="other">Otro / No estoy seguro</option>
        </select>
        <label htmlFor="es-notes" className="sr-only">Cuéntenos el problema</label>
        <input
          id="es-notes"
          name="notes"
          type="text"
          maxLength={300}
          value={f.notes}
          onChange={(e) => set("notes", e.target.value)}
          placeholder="Por ejemplo: se oyen ruidos en el ático en la noche"
          className={`${inputClass} mt-3`}
        />
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-[#A3261B]">
          No se pudo enviar. Por favor llámenos al {callLink}.
        </p>
      )}
      <button
        type="submit"
        disabled={!canSend || status === "loading"}
        aria-describedby="es-hint"
        className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#D4A843] px-6 py-3.5 text-lg font-bold text-[#0B1A14] transition-colors hover:bg-[#E5BE5F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? (
          <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Enviando...</>
        ) : (
          <><Phone className="h-5 w-5" aria-hidden="true" /> Llámenme</>
        )}
      </button>
      <p id="es-hint" className="text-center text-sm text-[#10201A]/70" aria-live="polite">
        {canSend || status === "loading" ? "" : `Para enviar, falta ${missingText}. `}
        Inspección gratis, sin compromiso. Yobani le llama para escoger una hora.
      </p>
    </form>
  );
}
