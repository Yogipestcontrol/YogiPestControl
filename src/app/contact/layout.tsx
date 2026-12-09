import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Yogis Pest Control",
  absoluteTitle: true,
  description:
    "Call or message Yogis Pest Control, licensed pest control based in Santa Ana serving Orange County and southeast LA County. Open 7 days, 8 AM to 8 PM.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
