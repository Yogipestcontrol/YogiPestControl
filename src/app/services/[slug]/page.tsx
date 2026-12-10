import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, MessageSquare, ArrowRight, CheckCircle, AlertTriangle, Wrench, ShieldCheck } from "lucide-react";
import { servicesData } from "@/data/services";
import { CTABanner } from "@/components/CTABanner";
import { TextYobaniLink } from "@/components/TextYobaniLink";
import { GuaranteeBadges } from "@/components/GuaranteeBadges";
import { SITE_CONFIG, SERVICES, bookHref } from "@/lib/constants";
import { serviceHeroImages } from "@/lib/images";
import { pageMeta, breadcrumbJsonLd, BUSINESS_ID, SERVED_COUNTIES, serviceId } from "@/lib/seo";
import { getServiceContent } from "@/data/service-content";
import { cityServicePagesForService } from "@/data/city-services";
import { ContentSections, FAQList, LinkGrid, PriceTable, faqJsonLd } from "@/components/ContentBlocks";
import { JobStoriesForService } from "@/components/JobStory";

// Only the slugs from generateStaticParams exist; anything else is a real 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) notFound();
  const extra = getServiceContent(slug);
  return pageMeta({
    title: extra?.metaTitle ?? service.metaTitle,
    description: extra?.metaDescription ?? service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) notFound();

  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);
  const extra = getServiceContent(slug);
  const book = bookHref({ pest: service.slug });
  const allFaqs = [...service.faqs, ...(extra?.extraFaqs ?? [])];
  const cityGuides = cityServicePagesForService(slug).map((p) => ({
    href: `/areas-we-serve/${p.citySlug}/${p.serviceSlug}`,
    anchor: p.h1,
  }));
  const cityLinks = [
    ...cityGuides,
    ...(extra?.cityLinks ?? []).filter((l) => !cityGuides.some((g) => g.href === l.href)),
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary section-divider">
        {serviceHeroImages[service.slug] && (
          <Image
            src={serviceHeroImages[service.slug]}
            alt={`${service.name} in Orange and Los Angeles Counties`}
            fill
            className="object-cover opacity-40"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-primary/40" />
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:pb-32 sm:pt-20">
          {/* Breadcrumbs */}
          <nav className="mb-6 text-sm text-white/50">
            <Link href="/" className="inline-flex min-h-11 items-center md:min-h-0 hover:text-white/70">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="inline-flex min-h-11 items-center md:min-h-0 hover:text-white/70">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white/80">{service.name}</span>
          </nav>
          <h1 className="mb-4 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">
            {service.heroHeadline}
          </h1>
          <p className="mb-8 max-w-2xl text-lg text-white/70">{service.heroSubtext}</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href={book}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-8 py-4 text-base font-semibold text-primary-dark transition-all hover:bg-accent-light hover:shadow-lg"
            >
              Book Free Inspection <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href={SITE_CONFIG.phoneTel}
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/30 px-8 py-4 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10"
            >
              <Phone className="h-5 w-5" /> Call {SITE_CONFIG.phone}
            </a>
          </div>
          <TextYobaniLink
            service={service.slug}
            location="service_page_hero"
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden /> Or text Yobani a photo of the problem
          </TextYobaniLink>
        </div>
      </section>

      <GuaranteeBadges />

      {/* Content */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Overview */}
              <div className="mb-12">
                <h2 className="mb-4 text-2xl font-bold text-foreground">About {service.name}</h2>
                <p className="text-base leading-relaxed text-muted">{service.content.overview}</p>
              </div>

              {extra && <ContentSections sections={extra.sections} />}
              {extra && <PriceTable rows={extra.pricing} heading={`${service.name} Cost in Orange County and LA County`} />}

              {/* Signs */}
              <div className="mb-12">
                <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-foreground">
                  <AlertTriangle className="h-6 w-6 text-accent" />
                  Signs You Need {service.name}
                </h2>
                <ul className="space-y-3">
                  {service.content.signs.map((sign, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      {sign}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Health risks */}
              <div className="mb-12">
                <h2 className="mb-4 text-2xl font-bold text-foreground">Health & Property Risks</h2>
                <ul className="space-y-3">
                  {service.content.risks.map((risk, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                      {risk}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Our process */}
              <div className="mb-12">
                <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-foreground">
                  <Wrench className="h-6 w-6 text-primary" />
                  Our Treatment Process
                </h2>
                <ol className="space-y-4">
                  {service.content.process.map((step, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                        {i + 1}
                      </span>
                      <span className="pt-1 text-sm text-muted">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Prevention */}
              <div className="mb-12">
                <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-foreground">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                  Prevention Tips
                </h2>
                <ul className="space-y-3">
                  {service.content.prevention.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recent job stories: renders nothing until one for this service is published. */}
              <JobStoriesForService service={service.slug} />

              <FAQList faqs={allFaqs} heading="Frequently Asked Questions" />

              <LinkGrid heading={`${service.name} Near You`} links={cityLinks} />
              {extra && <LinkGrid heading="Related Guides" links={extra.related} />}
              {extra && <p className="text-xs text-muted">Page updated {extra.updated}</p>}
            </div>
            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Quick contact card */}
              <div className="sticky top-32 space-y-6">
                <div className="rounded-xl border border-border bg-surface p-6">
                  <h3 className="mb-2 text-lg font-bold text-foreground">Get a Free Quote</h3>
                  <p className="mb-4 text-sm text-muted">Free inspection. Open 7 days, 8 AM to 8 PM.</p>
                  <div className="flex flex-col gap-3">
                    <Link
                      href={book}
                      className="rounded-lg bg-accent px-6 py-3 text-center text-sm font-semibold text-primary-dark transition-all hover:bg-accent-light"
                    >
                      Book Free Inspection
                    </Link>
                    <a
                      href={SITE_CONFIG.phoneTel}
                      className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-light"
                    >
                      <Phone className="h-4 w-4" /> {SITE_CONFIG.phone}
                    </a>
                    <TextYobaniLink
                      service={service.slug}
                      location="service_page_sidebar"
                      className="flex items-center justify-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold text-primary transition-all hover:border-primary hover:bg-primary/5"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden /> Text Yobani a photo
                    </TextYobaniLink>
                  </div>
                </div>

                {/* Related services */}
                <div className="rounded-xl border border-border bg-surface p-6">
                  <h3 className="mb-4 text-lg font-bold text-foreground">Related Services</h3>
                  <ul className="space-y-3">
                    {relatedServices.map((rs) => (
                      <li key={rs.slug}>
                        <Link
                          href={`/services/${rs.slug}`}
                          className="flex min-h-11 items-center justify-between text-sm text-muted transition-colors hover:text-primary md:min-h-0"
                        >
                          {rs.name}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pest quiz CTA */}
                <div className="rounded-xl border border-accent/30 bg-accent/5 p-6">
                  <h3 className="mb-2 text-base font-bold text-foreground">Not Sure What Pest You Have?</h3>
                  <p className="mb-4 text-sm text-muted">Take our quick quiz to identify your pest.</p>
                  <Link
                    href="/pest-quiz"
                    className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light"
                  >
                    Take the Quiz <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        headline={`Need ${service.name}?`}
        textService={service.slug}
        subtext="Schedule your free inspection. Serving Orange County and southeast Los Angeles County."
        bookHref={book}
      />

      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([["Services", "/services"], [service.name, `/services/${service.slug}`]])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": serviceId(service.slug),
            name: service.name,
            serviceType: service.name,
            description: service.metaDescription,
            url: `${SITE_CONFIG.url}/services/${service.slug}`,
            provider: { "@id": BUSINESS_ID },
            areaServed: SERVED_COUNTIES,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(allFaqs)) }}
      />
    </>
  );
}
