import { ExternalLink, Star } from "lucide-react";
import { GOOGLE_PROFILE, GOOGLE_REVIEWS, reviewMonth, type Review } from "@/data/reviews";

// Which review tags (Review.service in src/data/reviews.ts) count as relevant for each
// service page, best match first. Services with fewer than two matches are topped up
// with general reviews about Yobani's recurring service. Reviews are never invented
// or reworded: long ones are cut at a sentence boundary and marked with an ellipsis.
const SERVICE_REVIEW_TAGS: Record<string, string[]> = {
  "rodent-control": ["Rodent exclusion", "Roof rats", "Rodent control"],
  "exclusion-repairs": ["Rodent exclusion", "Rodent control", "Roof rats"],
  "attic-cleanout": ["Rodent exclusion", "Roof rats", "Rodent control"],
  "wildlife-trapping": ["Wildlife", "Odor inspection"],
  "dead-animal-removal": ["Odor inspection", "Wildlife"],
  "tick-flea-treatment": ["Flea treatment"],
  "mosquito-control": ["Monthly service"],
  "commercial-pest-control": ["Recurring service", "Monthly service"],
};

const GENERAL_TAGS = ["Recurring service", "Monthly service"];
const MAX_REVIEWS = 3;
const EXCERPT_LIMIT = 420;

export function reviewsForService(slug: string): Review[] {
  const tags = SERVICE_REVIEW_TAGS[slug] ?? [];
  const picked: Review[] = [];
  for (const tag of tags) {
    for (const r of GOOGLE_REVIEWS) {
      if (r.service === tag && !picked.includes(r)) picked.push(r);
    }
  }
  if (picked.length < 2) {
    for (const tag of GENERAL_TAGS) {
      for (const r of GOOGLE_REVIEWS) {
        if (r.service === tag && !picked.includes(r)) picked.push(r);
      }
    }
  }
  return picked.slice(0, MAX_REVIEWS);
}

/** Verbatim excerpt cut at the last full sentence under the limit. */
export function reviewExcerpt(text: string, limit = EXCERPT_LIMIT): string {
  if (text.length <= limit) return text;
  const sentences = text.split(/(?<=[.!?])\s+/);
  let out = "";
  for (const s of sentences) {
    const next = out ? `${out} ${s}` : s;
    if (next.length > limit) break;
    out = next;
  }
  return `${out || text.slice(0, limit).trimEnd()} …`;
}

function Stars({ rating, size = "h-4 w-4" }: { rating: number; size?: string }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          aria-hidden
          className={`${size} ${n <= rating ? "fill-accent text-accent" : "fill-border text-border"}`}
        />
      ))}
    </div>
  );
}

export function ServiceReviewStrip({ slug }: { slug: string }) {
  const reviews = reviewsForService(slug);
  if (reviews.length === 0) return null;
  return (
    <section className="mb-12" aria-labelledby="service-reviews-heading">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="service-reviews-heading" className="text-2xl font-bold text-foreground">
            From Yobani&apos;s Google reviews
          </h2>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted">
            <Stars rating={Math.round(GOOGLE_PROFILE.rating)} />
            <span>
              {GOOGLE_PROFILE.rating.toFixed(1)} from {GOOGLE_PROFILE.reviewCount} Google reviews
            </span>
          </div>
        </div>
        <a
          href={GOOGLE_PROFILE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light md:min-h-0"
        >
          Read all {GOOGLE_PROFILE.reviewCount} on Google <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
      <div className={`grid gap-4 ${reviews.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {reviews.map((r) => (
          <figure key={r.name + r.date} className="flex flex-col rounded-xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between gap-3">
              <Stars rating={r.rating} />
              {r.service && (
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  {r.service}
                </span>
              )}
            </div>
            <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground/80">
              &ldquo;{reviewExcerpt(r.text)}&rdquo;
            </blockquote>
            <figcaption className="mt-4 border-t border-border pt-3 text-sm">
              <span className="font-semibold text-foreground">{r.name}</span>
              <span className="text-muted"> &middot; Google, {reviewMonth(r.date)}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
