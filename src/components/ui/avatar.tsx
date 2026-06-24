import { initials } from "@/lib/utils";
import { cn } from "@/lib/utils";

const palette = [
  "from-teal-700 to-cyan-500",
  "from-slate-800 to-teal-600",
  "from-amber-700 to-orange-400",
  "from-indigo-800 to-sky-500",
  "from-rose-800 to-amber-500",
  "from-emerald-800 to-lime-500",
];

export function Avatar({
  name,
  className,
  index = 0,
}: {
  name: string;
  className?: string;
  index?: number;
}) {
  return (
    <div
      className={cn(
        "flex aspect-square shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white shadow-sm ring-2 ring-white",
        palette[index % palette.length],
        className,
      )}
      aria-label={name}
    >
      {initials(name)}
    </div>
  );
}
