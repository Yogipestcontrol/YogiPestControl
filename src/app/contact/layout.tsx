import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Yogi's Pest Control",
  absoluteTitle: true,
  description:
    "Call or message Yogi's Pest Control, licensed pest control based in Santa Ana serving Orange County and southeast LA County. Open 7 days, 8 AM to 8 PM.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
