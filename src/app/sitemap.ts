import type { MetadataRoute } from "next";
import { servicesData } from "@/data/services";
import { CITY_DATA } from "@/data/cities";
import { pestsData } from "@/data/pests";
import { blogPosts } from "@/data/blog-posts";
import { blogCategories } from "@/data/blog-categories";
import { CONTENT_UPDATED } from "@/lib/seo";
import { CITY_SERVICE_PAGES } from "@/data/city-services";
import { publishedJobStories } from "@/data/job-stories";

const BASE_URL = "https://yogispestcontrol.com";

export default function sitemap(): MetadataRoute.Sitemap {
  // Real dates, not the build time: bump CONTENT_UPDATED when page content changes.
  const now = new Date(CONTENT_UPDATED);
  const newestPost = blogPosts.reduce((a, p) => (p.publishedAt > a ? p.publishedAt : a), "");

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/areas-we-serve`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/pests`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(newestPost), changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/book`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/free-inspection`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/pest-control-cost`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/reviews`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/pest-quiz`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/es`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  // Service pages
  const servicePages: MetadataRoute.Sitemap = servicesData.map((service) => ({
    url: `${BASE_URL}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // City pages
  const cityPages: MetadataRoute.Sitemap = CITY_DATA.map((city) => ({
    url: `${BASE_URL}/areas-we-serve/${city.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: city.priority === "high" ? 0.9 : city.priority === "medium" ? 0.8 : 0.7,
  }));

  // City × service pages
  const cityServicePages: MetadataRoute.Sitemap = CITY_SERVICE_PAGES.map((p) => ({
    url: `${BASE_URL}/areas-we-serve/${p.citySlug}/${p.serviceSlug}`,
    lastModified: new Date(p.updated),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  // Pest pages
  const pestPages: MetadataRoute.Sitemap = pestsData.map((pest) => ({
    url: `${BASE_URL}/pests/${pest.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Blog posts
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Blog categories
  const categoryPages: MetadataRoute.Sitemap = blogCategories.map((cat) => ({
    url: `${BASE_URL}/blog/category/${cat.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  // Job stories: only the ones the owner has approved and published.
  const jobStories = publishedJobStories();
  const jobPages: MetadataRoute.Sitemap = jobStories.length
    ? [
        { url: `${BASE_URL}/jobs`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 },
        ...jobStories.map((s) => ({
          url: `${BASE_URL}/jobs/${s.slug}`,
          lastModified: new Date(`${s.month}-01`),
          changeFrequency: "yearly" as const,
          priority: 0.5,
        })),
      ]
    : [];

  return [
    ...staticPages,
    ...servicePages,
    ...cityPages,
    ...cityServicePages,
    ...pestPages,
    ...blogPages,
    ...categoryPages,
    ...jobPages,
  ];
}
