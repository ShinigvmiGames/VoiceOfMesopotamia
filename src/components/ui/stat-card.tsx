import { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "teal",
}: {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  tone?: "teal" | "gold" | "slate" | "rose";
}) {
  const tones = {
    teal: "bg-[var(--primary-soft)] text-[var(--primary)]",
    gold: "bg-[var(--gold-soft)] text-[var(--gold-strong)]",
    slate: "bg-slate-100 text-slate-700",
    rose: "bg-rose-50 text-rose-700",
  };

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[var(--muted-foreground)]">
            {label}
          </p>
          <p className="mt-2 text-3xl font-semibold text-[var(--foreground)]">
            {value}
          </p>
        </div>
        <div className={cn("rounded-md p-2.5", tones[tone])}>
          <Icon className="size-5" />
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-[var(--muted-foreground)]">
        {detail}
      </p>
    </div>
  );
}
