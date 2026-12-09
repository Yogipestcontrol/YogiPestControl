import { Clock, CheckCircle, Camera, ShieldCheck, Heart, Search } from "lucide-react";

// Only facts Yobani has confirmed: no response-time promises, satisfaction guarantees
// or insurance claims.
const badges = [
  { label: "Owner-Operated", Icon: Heart },
  { label: "Free Inspections", Icon: Search },
  { label: "Photos of Every Entry Point", Icon: Camera },
  { label: "1-Year Warranty on Sealing Work", Icon: CheckCircle },
  { label: "CA License OPR 14866", Icon: ShieldCheck },
  { label: "Open 7 Days, 8 AM to 8 PM", Icon: Clock },
];

export function GuaranteeBadges() {
  return (
    <div className="border-y border-border bg-surface-alt">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {badges.map(({ label, Icon }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <span className="text-xs font-semibold text-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
