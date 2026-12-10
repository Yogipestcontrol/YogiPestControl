import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JobStory } from "@/components/JobStory";
import { getPublishedJobStory, publishedJobStories } from "@/data/job-stories";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";

// Only published stories get a page. Drafts are a real 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return publishedJobStories().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const story = getPublishedJobStory(slug);
  if (!story) notFound();
  return pageMeta({
    title: story.title,
    description: story.problem,
    path: `/jobs/${story.slug}`,
    image: story.photos[0]?.src,
  });
}

export default async function JobStoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getPublishedJobStory(slug);
  if (!story) notFound();

  return (
    <>
      <section className="bg-primary section-divider">
        <div className="mx-auto max-w-4xl px-4 pb-20 pt-16 sm:pt-20">
          <nav className="mb-6 text-sm text-white/75">
            <Link href="/" className="inline-flex min-h-11 items-center md:min-h-0 hover:text-white/70">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/jobs" className="inline-flex min-h-11 items-center md:min-h-0 hover:text-white/70">Recent Jobs</Link>
          </nav>
          <h1 className="max-w-3xl text-3xl font-extrabold text-white sm:text-4xl">{story.title}</h1>
        </div>
      </section>
      <section className="bg-background py-16">
        <div className="mx-auto max-w-4xl px-4">
          <JobStory story={story} />
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([["Recent Jobs", "/jobs"], [story.title, `/jobs/${story.slug}`]])),
        }}
      />
    </>
  );
}
