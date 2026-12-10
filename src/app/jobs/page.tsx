import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobStoryCard } from "@/components/JobStory";
import { CTABanner } from "@/components/CTABanner";
import { publishedJobStories } from "@/data/job-stories";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return pageMeta({
    title: "Recent Jobs: Photos From Real Pest and Wildlife Work",
    description:
      "Real jobs from Yogis Pest Control: rodent sealing, attic cleanouts and wildlife work in Orange County and southeast LA County, with photos from the job.",
    path: "/jobs",
  });
}

export default function JobsPage() {
  const stories = publishedJobStories();
  // Nothing approved yet: this page does not exist.
  if (stories.length === 0) notFound();

  return (
    <>
      <section className="bg-primary section-divider">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:pt-20">
          <h1 className="mb-4 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">Recent Jobs</h1>
          <p className="max-w-2xl text-lg text-white/70">
            A few jobs Yobani has done, with photos from the job and what the work involved.
          </p>
        </div>
      </section>
      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <JobStoryCard key={s.slug} story={s} />
          ))}
        </div>
      </section>
      <CTABanner
        headline="Have a problem like these?"
        subtext="Schedule your free inspection. Serving Orange County and southeast Los Angeles County."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([["Recent Jobs", "/jobs"]])) }}
      />
    </>
  );
}
