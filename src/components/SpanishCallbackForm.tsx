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

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";
const labelClass = "mb-1.5 block text-sm font-medium text-foreground";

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
    <a href={SITE_CONFIG.phoneTel} className="font-semibold text-primary underline">
      {SITE_CONFIG.phone}
    </a>
  );

  if (status === "sent") {
    return (
      <div className="text-center" role="status">
        <CheckCircle className="mx-auto mb-4 h-12 w-12 text-green-600" aria-hidden="true" />
        <h3 className="mb-2 text-2xl font-bold text-foreground">Listo. Yobani le llamará para fijar una hora.</h3>
        <p className="text-sm text-muted">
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
        <p className="mt-1.5 text-xs text-muted">¿No ve su ciudad? Llame al {callLink} y pregunte.</p>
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
      <p id="es-hint" className="sr-only">
        Escriba su nombre, un teléfono con código de área, su ciudad, y escoja el problema o descríbalo.
      </p>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-600">
          No se pudo enviar. Por favor llámenos al {callLink}.
        </p>
      )}
      <button
        type="submit"
        disabled={!canSend || status === "loading"}
        aria-describedby="es-hint"
        className="flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-base font-semibold text-primary-dark transition-all hover:bg-accent-light hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "loading" ? (
          <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Enviando...</>
        ) : (
          <><Phone className="h-5 w-5" aria-hidden="true" /> Llámenme</>
        )}
      </button>
      <p className="text-center text-xs text-muted">
        Inspección gratis, sin compromiso. Yobani le llama para escoger una hora.
      </p>
    </form>
  );
}
