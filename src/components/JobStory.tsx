import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, MapPin, Calendar } from "lucide-react";
import { servicesData } from "@/data/services";
import {
  type JobStory as JobStoryData,
  type JobStoryPhoto,
  jobMonthLabel,
  publishedJobStoriesForService,
} from "@/data/job-stories";
import { bookHref } from "@/lib/constants";

function serviceName(slug: string): string {
  return servicesData.find((s) => s.slug === slug)?.name ?? "Pest Control";
}

/** The before/after pair: photos marked with a role, else the first two. */
function photoPair(photos: JobStoryPhoto[]): JobStoryPhoto[] {
  const before = photos.find((p) => p.role === "before");
  const after = photos.find((p) => p.role === "after");
  if (before && after) return [before, after];
  return photos.slice(0, 2);
}

function Photo({ photo, label, sizes }: { photo: JobStoryPhoto; label?: string; sizes: string }) {
  return (
    <figure>
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface">
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
        {label && (
          <span className="absolute left-3 top-3 rounded-md bg-primary/90 px-2 py-1 text-xs font-semibold text-white">
            {label}
          </span>
        )}
      </div>
      <figcaption className="mt-2 text-sm text-muted">{photo.caption}</figcaption>
    </figure>
  );
}

function StoryMeta({ story }: { story: JobStoryData }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
      <span>{serviceName(story.service)}</span>
      {story.city && (
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-4 w-4" aria-hidden /> {story.city}
        </span>
      )}
      <span className="inline-flex items-center gap-1">
        <Calendar className="h-4 w-4" aria-hidden /> {jobMonthLabel(story.month)}
      </span>
    </div>
  );
}

/** Full story: photo pair, short sections, then a booking link for the same service. */
export function JobStory({ story }: { story: JobStoryData }) {
  const pair = photoPair(story.photos);
  const rest = story.photos.filter((p) => !pair.includes(p));
  const pairLabels = pair.length === 2 && pair[0].role === "before" ? ["Before", "After"] : [];

  return (
    <article>
      <StoryMeta story={story} />

      {pair.length > 0 && (
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {pair.map((p, i) => (
            <Photo key={p.src} photo={p} label={pairLabels[i]} sizes="(min-width: 640px) 50vw, 100vw" />
          ))}
        </div>
      )}

      <div className="mt-10 space-y-8">
        <section>
          <h2 className="mb-2 text-xl font-bold text-foreground">The problem</h2>
          <p className="text-base leading-relaxed text-muted">{story.problem}</p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold text-foreground">What we found</h2>
          <p className="text-base leading-relaxed text-muted">{story.whatWeFound}</p>
        </section>
        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">What we did</h2>
          <ol className="space-y-3">
            {story.whatWeDid.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-sm text-muted">{step}</span>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold text-foreground">The result</h2>
          <p className="flex items-start gap-2 text-base leading-relaxed text-muted">
            <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
            {story.result}
          </p>
        </section>
      </div>

      {rest.length > 0 && (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <Photo key={p.src} photo={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
          ))}
        </div>
      )}

      <div className="mt-10 rounded-xl border border-border bg-surface p-6">
        <p className="mb-4 text-base font-semibold text-foreground">
          Dealing with something like this? Yobani will come out and take a look for free.
        </p>
        <Link
          href={bookHref({ pest: story.service })}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-primary-dark transition-all hover:bg-accent-light"
        >
          Book a Free Inspection <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

/** Small card used on /jobs and on service pages. */
export function JobStoryCard({ story }: { story: JobStoryData }) {
  const cover = photoPair(story.photos)[1] ?? story.photos[0];
  return (
    <Link
      href={`/jobs/${story.slug}`}
      className="group block overflow-hidden rounded-xl border border-border bg-surface transition-all hover:border-primary"
    >
      {cover && (
        <div className="relative aspect-[4/3]">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="p-5">
        <StoryMeta story={story} />
        <h3 className="mt-2 text-lg font-bold text-foreground group-hover:text-primary">{story.title}</h3>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
          Read the job <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

/** Optional slot for service pages. Renders nothing until a story for this service is published. */
export function JobStoriesForService({ service }: { service: string }) {
  const stories = publishedJobStoriesForService(service);
  if (stories.length === 0) return null;
  return (
    <div className="mb-12">
      <h2 className="mb-4 text-2xl font-bold text-foreground">Recent Jobs</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {stories.slice(0, 4).map((s) => (
          <JobStoryCard key={s.slug} story={s} />
        ))}
      </div>
    </div>
  );
}
