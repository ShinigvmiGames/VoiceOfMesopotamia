import Link from "next/link";
import Image from "next/image";

import { brandLogoSrc } from "@/lib/brand";

export function Logo({
  compact = false,
  inverted = false,
}: {
  compact?: boolean;
  inverted?: boolean;
}) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3">
      <div className="flex size-11 items-center justify-center rounded-full bg-white/92 p-1.5 shadow-sm ring-1 ring-black/8 transition group-hover:-translate-y-0.5">
        <Image
          src={brandLogoSrc}
          alt="Voice of Mesopotamia Logo"
          width={42}
          height={42}
          unoptimized
          priority
          className="h-full w-full object-contain"
        />
      </div>
      {!compact ? (
        <div className="hidden leading-tight sm:block">
          <p
            className={`text-sm font-bold ${
              inverted ? "text-white" : "text-[var(--foreground)]"
            }`}
          >
            Voice of Mesopotamia
          </p>
          <p
            className={`text-xs font-medium ${
              inverted ? "text-white/62" : "text-[var(--muted-foreground)]"
            }`}
          >
            Global Community Infrastructure
          </p>
        </div>
      ) : null}
    </Link>
  );
}
