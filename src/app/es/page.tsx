import Link from "next/link";
import { pageMeta, BUSINESS_ID } from "@/lib/seo";
import Image from "next/image";
import { Phone, ArrowRight, Shield, Clock, CheckCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { heroImages } from "@/lib/images";
import { SpanishCallbackForm } from "@/components/SpanishCallbackForm";

export const metadata = pageMeta({
  title: "Control de Plagas en Orange County y Los Angeles County | Yogis Pest Control",
  absoluteTitle: true,
  description:
    "Control de plagas con licencia en Orange County y el sureste de Los Angeles County, con base en Santa Ana. Ratas, áticos, fauna silvestre y más. 714-323-8262.",
  path: "/es",
  locale: "es_US",
  languages: { "en-US": "/", "es-US": "/es", "x-default": "/" },
});

const services = [
  { name: "Control de Roedores", desc: "Ratas, ratones y eliminación de roedores", slug: "rodent-control" },
  { name: "Control de Cucarachas", desc: "Eliminación completa de cucarachas", slug: "cockroach-control" },
  { name: "Control de Hormigas", desc: "Tratamiento de todas las especies de hormigas", slug: "ant-control" },
  { name: "Control de Avispas", desc: "Remoción segura de nidos de avispas", slug: "wasp-control" },
  { name: "Remoción de Abejas", desc: "Reubicación humanitaria de abejas", slug: "bee-removal" },
  { name: "Control de Mosquitos", desc: "Tratamiento de jardín y exteriores", slug: "mosquito-control" },
  { name: "Control de Arañas", desc: "Arañas comunes y venenosas", slug: "spider-control" },
  { name: "Chinches de Cama", desc: "Tratamiento de chinches de cama", slug: "bed-bug-treatment" },
  { name: "Trampeo de Vida Silvestre", desc: "Mapaches, zarigüeyas, zorrillos y ardillas", slug: "wildlife-trapping" },
  { name: "Limpieza de Ático", desc: "Limpieza, desinfección y reemplazo de aislamiento", slug: "attic-cleanout" },
  { name: "Sellado de Entradas", desc: "Sellamos por donde entran las ratas, con garantía de un año", slug: "exclusion-repairs" },
];

// Price ranges match PRICE_RANGES in src/app/api/mcp/business-info.ts (and /pest-control-cost).
const quickAnswers = [
  {
    q: "Tengo ratas en el ático",
    a: "Si oye rasguños o pasos en el techo en la noche, casi siempre son ratas de techo. Yobani pone trampas, busca por dónde se están metiendo y le da un presupuesto con fotos de cada entrada. El control de ratas normalmente cuesta de $200 a $500. Tapar las entradas se cobra aparte, normalmente de $300 a $1,500 o más, y tiene garantía de un año.",
  },
  {
    q: "Hay mapaches o zorrillos debajo de la casa",
    a: `Yobani tiene licencia de trampeo de Fish and Wildlife (${SITE_CONFIG.trappingLicense}). Atrapa al animal de forma humanitaria y luego se tapa por donde entró para que no se meta otro. En California no se pueden soltar mapaches, zorrillos ni tlacuaches en otro lugar. El trampeo normalmente cuesta de $250 a $600.`,
  },
  {
    q: "Necesito limpiar el ático",
    a: "Después de las ratas, el ático queda con excremento, orines y nidos. Sacamos todo eso, desinfectamos y, si hace falta, cambiamos el aislamiento. Cada parte se cotiza por separado. Normalmente va de $500 a $3,000 o más, según el tamaño del ático y cómo esté.",
  },
  {
    q: "¿Cuánto cuesta la inspección?",
    a: "La inspección es gratis y sin compromiso. Yobani viene, revisa la casa y le da el precio antes de empezar cualquier trabajo.",
  },
];

export default function SpanishPage() {
  return (
    <div lang="es">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary section-divider">
        <Image
          src={heroImages.homepage}
          alt=""
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/65 to-primary/50" />
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 text-center sm:pb-32 sm:pt-24">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-1.5 text-sm font-semibold text-accent">
            <Shield className="h-4 w-4" />
            Licencia de California {SITE_CONFIG.license}
          </div>
          <h1 className="mb-6 text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
            Control de Plagas Profesional
            <span className="block text-accent">en Orange County y Los Angeles County</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/70">
            Servimos todas las ciudades de Orange County y ciudades del sureste de Los Angeles
            County, desde Long Beach hasta Diamond Bar. Con base en Santa Ana. Inspección gratuita,
            abierto 7 días de 8 AM a 8 PM.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={SITE_CONFIG.phoneTel}
              className="flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-lg font-bold text-primary-dark transition-all hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-lg"
            >
              <Phone className="h-5 w-5" />
              Llame Ahora: {SITE_CONFIG.phone}
            </a>
            <a
              href="#formulario"
              className="flex items-center gap-2 rounded-xl border-2 border-white/30 px-8 py-4 text-lg font-semibold text-white transition-all hover:border-white hover:bg-white/10"
            >
              Inspección Gratuita <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Spanish callback form + quick answers */}
      <section id="formulario" className="scroll-mt-24 bg-background py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-10">
            <h2 className="mb-2 text-2xl font-bold text-foreground">Pida que le llamemos</h2>
            <p className="mb-6 text-muted">
              Son cuatro preguntas nada más. La dirección y la hora las arregla con Yobani por
              teléfono.
            </p>
            <SpanishCallbackForm />
          </div>

          <div>
            <h2 className="mb-2 text-2xl font-bold text-foreground">Preguntas comunes</h2>
            <p className="mb-6 text-muted">
              ¿Prefiere hablar? Llame al{" "}
              <a href={SITE_CONFIG.phoneTel} className="font-semibold text-primary underline">
                {SITE_CONFIG.phone}
              </a>
              . Yobani habla español.
            </p>
            <div className="space-y-3">
              {quickAnswers.map((qa) => (
                <details key={qa.q} className="group rounded-xl border border-border bg-surface p-5">
                  <summary className="cursor-pointer list-none font-semibold text-foreground marker:hidden">
                    {qa.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{qa.a}</p>
                </details>
              ))}
            </div>
            <a
              href={SITE_CONFIG.phoneTel}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white transition-all hover:bg-primary-light"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Llame Ahora: {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              ¿Por Qué Elegir Yogis Pest Control?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted">
              El dueño, Yobani Arreola, hace cada inspección y cada trabajo él mismo.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Clock, title: "Abierto 7 Días", desc: "De 8 AM a 8 PM, todos los días. Para una urgencia, llame y le decimos cuándo podemos llegar." },
              { icon: Shield, title: "Con Licencia", desc: `Operador con licencia de California (${SITE_CONFIG.license}) y licencia de trampeo de Fish and Wildlife (${SITE_CONFIG.trappingLicense}). Productos aplicados según la etiqueta.` },
              { icon: CheckCircle, title: "Fotos de Cada Entrada", desc: "El presupuesto incluye fotos de cada entrada que encontramos. El sellado tiene garantía de un año." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-xl border border-border bg-surface p-8 text-center transition-shadow hover:shadow-lg">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-foreground">{title}</h3>
                <p className="text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface-alt py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Nuestros Servicios
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted">
              Ofrecemos soluciones completas para todo tipo de plagas.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex items-start gap-4 rounded-xl border border-border bg-surface p-6 transition-all hover:border-primary/30 hover:shadow-md"
              >
                <div>
                  <h3 className="mb-1 font-bold text-foreground group-hover:text-primary">
                    {service.name}
                  </h3>
                  <p className="text-sm text-muted">{service.desc}</p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            ¿Tiene un Problema de Plagas?
          </h2>
          <p className="mb-8 text-lg text-white/70">
            Llámenos hoy para una inspección gratuita. Hablamos español.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={SITE_CONFIG.phoneTel}
              className="flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-lg font-bold text-primary-dark transition-all hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-lg"
            >
              <Phone className="h-5 w-5" />
              {SITE_CONFIG.phone}
            </a>
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded-xl border-2 border-white/30 px-8 py-4 text-lg font-semibold text-white transition-all hover:border-white hover:bg-white/10"
            >
              Contáctenos <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://yogispestcontrol.com/es",
            url: "https://yogispestcontrol.com/es",
            inLanguage: "es-US",
            name: "Control de Plagas en Orange County y Los Angeles County, CA",
            description:
              "Control de plagas con licencia en Orange County y el sureste de Los Angeles County, con base en Santa Ana. Inspección gratuita.",
            about: { "@id": BUSINESS_ID },
          }),
        }}
      />
    </div>
  );
}
