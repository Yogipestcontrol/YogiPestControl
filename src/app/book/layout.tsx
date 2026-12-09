import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book a Free Pest Inspection",
  description:
    "Book a free pest inspection in Orange County or southeast LA County online. Pick your pest, city and a preferred time. Yobani calls to confirm. 714-323-8262.",
  path: "/book",
});

export default function BookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
