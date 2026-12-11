import Link from "next/link";
import Image from "next/image";
import { Phone, Star } from "lucide-react";
import { pageMeta, BUSINESS_ID } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";
import { GOOGLE_PROFILE, GOOGLE_REVIEWS, TOTAL_REVIEWS } from "@/data/reviews";
import { SpanishCallbackForm } from "@/components/SpanishCallbackForm";
import { SpanishTextLink } from "@/components/SpanishTextLink";
import { HtmlLang } from "@/components/HtmlLang";

export const metadata = pageMeta({
  title: "Control de Plagas en Orange County y Los Angeles County | Yogis Pest Control",
  absoluteTitle: true,
  description:
    "Control de plagas con licencia en Orange County y el sureste de Los Angeles County, con base en Santa Ana. Ratas, áticos, animales y más. Yobani habla español. 714-323-8262.",
  path: "/es",
  locale: "es_US",
  languages: { "en-US": "/", "es-US": "/es", "x-default": "/" },
});

// Same styles as the English home page (src/app/page.tsx), so /es reads as the same company.
const display =
  "font-[family-name:var(--font-condensed)] font-extrabold uppercase leading-[0.95] [font-stretch:75%]";
const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

const services = [
  { name: "Ratas y ratones", desc: "Trampas y revisión de por dónde se meten", slug: "rodent-control" },
  { name: "Sellado de entradas", desc: "Tapamos por donde entran, con garantía de un año", slug: "exclusion-repairs" },
  { name: "Limpieza de ático", desc: "Sacamos excremento y nidos, desinfectamos y cambiamos el aislamiento", slug: "attic-cleanout" },
  { name: "Mapaches, zorrillos y tlacuaches", desc: "Trampeo con licencia de Fish and Wildlife", slug: "wildlife-trapping" },
  { name: "Cucarachas", desc: "Cucaracha alemana y americana", slug: "cockroach-control" },
  { name: "Hormigas", desc: "Hormiga argentina, hormiga de fuego y más", slug: "ant-control" },
  { name: "Avispas", desc: "Quitamos nidos de avispas", slug: "wasp-control" },
  { name: "Abejas", desc: "Quitamos panales y enjambres", slug: "bee-removal" },
  { name: "Mosquitos", desc: "Tratamiento del patio y alrededor de la casa", slug: "mosquito-control" },
  { name: "Arañas", desc: "Viudas negras y arañas comunes", slug: "spider-control" },
  { name: "Chinches de cama", desc: "Tratamiento de cuartos y colchones", slug: "bed-bug-treatment" },
];

// Price ranges match PRICE_RANGES in src/app/api/mcp/business-info.ts (and /pest-control-cost).
const quickAnswers = [
  {
    q: "Tengo ratas en el ático",
    a: "Si oye rasguños o pasos en el techo en la noche, casi siempre son ratas de techo. Yobani pone trampas, busca por dónde se están metiendo y le da un presupuesto con fotos de cada entrada. El control de ratas normalmente cuesta de $200 a $500. Tapar las entradas se cobra aparte, normalmente de $300 a $1,500 o más, y tiene garantía de un año.",
  },
  {
    q: "Hay mapaches o zorrillos debajo de la casa",
    a: `Yobani tiene licencia de trampeo de Fish and Wildlife (${SITE_CONFIG.trappingLicense}). Atrapa al animal sin lastimarlo y luego se tapa por donde entró para que no se meta otro. En California no se pueden soltar mapaches, zorrillos ni tlacuaches en otro lugar. El trampeo normalmente cuesta de $250 a $600.`,
  },
  {
    q: "Necesito limpiar el ático",
    a: "Después de las ratas, el ático queda con excremento, orines y nidos. Sacamos todo eso, desinfectamos y, si hace falta, cambiamos el aislamiento. Cada parte se cotiza por separado. Normalmente va de $500 a $3,000 o más, según el tamaño del ático y cómo esté.",
  },
  {
    q: "¿Cuánto cuesta la inspección?",
    a: "La inspección es gratis y sin compromiso. Yobani viene, revisa la casa y le da el precio antes de empezar cualquier trabajo.",
  },
  {
    q: "¿Yobani habla español?",
    a: "Sí. Puede llamarle o mandarle un texto en español, y él mismo le explica todo en la inspección.",
  },
];

// Three short reviews. Customers wrote them in English, so they are shown as written.
const reviews = GOOGLE_REVIEWS.filter((r) => r.text.length < 220).slice(0, 3);

export default function SpanishPage() {
  return (
    <div lang="es">
      <HtmlLang lang="es" />

      {/* Hero: same night palette, condensed type and gold call button as the English home page */}
      <section className="relative overflow-hidden bg-[#0B1A14] text-white">
        <div className="absolute inset-0 lg:left-[38%]">
          <Image
            src="/images/heroes/real-photo-2.jpg"
            alt="Yobani Arreola, dueño de Yogis Pest Control, junto a su camioneta de trabajo frente a una casa"
            fill
            priority
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover object-[50%_80%]"
          />
          <div aria-hidden className="absolute inset-y-0 left-0 hidden w-2/5 bg-gradient-to-r from-[#0B1A14] to-transparent lg:block" />
        </div>
        <div aria-hidden className="cine-vignette absolute inset-0" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#0B1A14]/95 via-[#0B1A14]/70 to-[#0B1A14]/20" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0B1A14] to-transparent" />
        <div aria-hidden className="cine-grain absolute inset-0" />

        <div className="relative mx-auto flex min-h-[80svh] max-w-7xl flex-col justify-end px-5 pb-20 pt-16 sm:px-8 sm:pb-24">
          <h1 className="mb-6 max-w-xl">
            <span className="block text-sm font-semibold text-[#D4A843] sm:text-base">Yogis Pest Control</span>
            <span className="mt-1 block text-xl font-bold leading-snug text-white sm:text-3xl">
              Control de plagas con licencia en Orange County y el sureste de Los Angeles County. El dueño viene en
              persona.
            </span>
          </h1>

          <p className="font-[family-name:var(--font-condensed)] text-[clamp(2.75rem,8vw,7rem)] font-extrabold uppercase leading-[0.98] [font-stretch:72%]">
            ¿Ratas en
            <br />
            el ático a las
            <br />2 de la mañana?
          </p>
          <p className="mt-4 font-[family-name:var(--font-condensed)] text-[clamp(1.75rem,4vw,3rem)] font-extrabold uppercase leading-[0.9] text-[#D4A843] [font-stretch:72%]">
            Llame a Yobani. Habla español.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={SITE_CONFIG.phoneTel}
              className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#D4A843] px-8 py-4 text-lg font-bold text-[#0B1A14] transition-colors hover:bg-[#E5BE5F] ${focusRing} focus-visible:outline-white`}
            >
              <Phone className="h-5 w-5" aria-hidden /> Llamar al {SITE_CONFIG.phone}
            </a>
            <SpanishTextLink
              location="es_hero"
              className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/40 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10 ${focusRing} focus-visible:outline-white`}
            />
          </div>
          <p className="mt-5 text-sm text-white/75">
            <a href="#formulario" className="font-semibold text-white underline underline-offset-4 hover:text-[#D4A843]">
              O pida que Yobani le llame
            </a>
            . {GOOGLE_PROFILE.rating.toFixed(1)} estrellas en {TOTAL_REVIEWS} reseñas de Google y Angi. Licencia de
            California {SITE_CONFIG.license}. Abierto los 7 días, de 8 AM a 8 PM.
          </p>
        </div>
      </section>

      {/* Callback form + quick answers */}
      <section id="formulario" className="cine-curtain scroll-mt-24 bg-[#EEF2EC] py-20 text-[#10201A] sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div className="rounded-lg bg-white p-6 shadow-[0_24px_48px_-32px_rgb(11_26_20/0.45)] sm:p-10">
            <h2 className={`${display} text-[clamp(2rem,4vw,3rem)]`}>Pida que le llamemos</h2>
            <p className="mb-6 mt-3 text-[#10201A]/75">
              Son cuatro preguntas nada más. La dirección y la hora las arregla con Yobani por teléfono.
            </p>
            <SpanishCallbackForm />
          </div>

          <div>
            <h2 className={`${display} text-[clamp(2rem,4vw,3rem)]`}>Lo que la gente pregunta primero</h2>
            <p className="mt-3 text-lg text-[#10201A]/75">
              ¿Prefiere hablar? Llame al{" "}
              <a href={SITE_CONFIG.phoneTel} className="font-semibold text-[#1B4332] underline underline-offset-4">
                {SITE_CONFIG.phone}
              </a>
              . Yobani habla español.
            </p>
            <div className="mt-8 divide-y divide-[#10201A]/15 border-y border-[#10201A]/15">
              {quickAnswers.map((qa) => (
                <details key={qa.q} className="group py-5">
                  <summary
                    className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold ${focusRing} focus-visible:outline-[#1B4332]`}
                  >
                    {qa.q}
                    <span aria-hidden className="text-2xl leading-none text-[#1B4332] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl leading-relaxed text-[#10201A]/75">{qa.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet Yobani */}
      <section className="bg-[#1B4332] py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg lg:order-2">
            <Image
              src="/images/heroes/real-photo-1.jpg"
              alt="Yobani con traje de protección sacando un panal de abejas de adentro de una pared"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className={`${display} text-[clamp(2.25rem,5vw,4rem)]`}>
              La persona que le contesta es la persona que llega
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-white/80">
              <p>
                Yogis Pest Control es Yobani Arreola. Él contesta el teléfono, hace la inspección y hace el trabajo. No
                manda a otra persona.
              </p>
              <p>
                Tiene licencia de operador de la Junta de Control de Plagas de California ({SITE_CONFIG.license}) y
                licencia de trampeo de Fish and Wildlife ({SITE_CONFIG.trappingLicense}), que el estado pide para atrapar
                mapaches, zorrillos y tlacuaches.
              </p>
              <p>
                El presupuesto incluye fotos de cada entrada que encuentra, para que usted vea lo mismo que él. Los
                productos se aplican según la etiqueta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-[#0B1A14] pb-28 pt-20 text-white sm:pb-36 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 className={`${display} text-[clamp(2.25rem,5vw,4rem)]`}>
              {TOTAL_REVIEWS} reseñas en Google y Angi, todas de cinco estrellas
            </h2>
            <a
              href={GOOGLE_PROFILE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center text-base font-semibold text-[#D4A843] hover:text-[#E5BE5F] md:min-h-0"
            >
              Ver las {GOOGLE_PROFILE.reviewCount} en Google
            </a>
          </div>
          <p className="mt-4 text-sm text-white/75">Los clientes las escribieron en inglés. Aquí están tal como las dejaron.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name + r.date} className="rounded-lg bg-white/[0.06] p-6">
                <div className="flex gap-0.5" role="img" aria-label={`${r.rating} de 5 estrellas`}>
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#D4A843] text-[#D4A843]" aria-hidden />
                  ))}
                </div>
                <blockquote lang="en" className="mt-3 leading-relaxed text-white/90">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-sm text-white/75">{r.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Services index */}
      <section className="cine-curtain bg-[#EEF2EC] py-20 text-[#10201A] sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div>
            <h2 className={`${display} text-[clamp(2rem,4vw,3.25rem)]`}>Lo que hacemos</h2>
            <p className="mt-4 max-w-sm text-[#10201A]/75">
              Las páginas de cada servicio están en inglés. Si tiene preguntas, llame o mándele un texto a Yobani en
              español.
            </p>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-[#10201A]/15">
                <Link
                  href={`/services/${s.slug}`}
                  hrefLang="en"
                  className={`group block py-4 ${focusRing} focus-visible:outline-[#1B4332]`}
                >
                  <span className="block text-lg font-semibold text-[#1B4332] group-hover:underline group-hover:underline-offset-4">
                    {s.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-[#10201A]/70">{s.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing call */}
      <section className="cine-curtain bg-[#D4A843] py-20 text-[#0B1A14] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="max-w-xl text-lg text-[#0B1A14]/75">
            ¿Los volvió a oír esta noche? Llame y le decimos qué tan pronto podemos ir.
          </p>
          <a
            href={SITE_CONFIG.phoneTel}
            className={`mt-4 inline-flex items-center gap-4 font-[family-name:var(--font-condensed)] text-[clamp(3rem,10vw,8rem)] font-extrabold leading-none text-[#1B4332] [font-stretch:70%] hover:text-[#0B1A14] ${focusRing} focus-visible:outline-[#0B1A14]`}
          >
            <Phone className="h-[0.6em] w-[0.6em]" aria-hidden />
            {SITE_CONFIG.phone}
          </a>
          <p className="mt-6 text-[#0B1A14]/75">
            También puede{" "}
            <SpanishTextLink location="es_closing" className="font-semibold text-[#0B1A14] underline underline-offset-4">
              mandarle un texto con una foto
            </SpanishTextLink>{" "}
            o{" "}
            <a href="#formulario" className="font-semibold text-[#0B1A14] underline underline-offset-4">
              pedir que le llame
            </a>
            . Abierto los 7 días, de 8 AM a 8 PM.
          </p>
        </div>
      </section>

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
              "Control de plagas con licencia en Orange County y el sureste de Los Angeles County, con base en Santa Ana. Inspección gratis.",
            about: { "@id": BUSINESS_ID },
          }),
        }}
      />
    </div>
  );
}
