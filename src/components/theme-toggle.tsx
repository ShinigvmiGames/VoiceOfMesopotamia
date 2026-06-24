"use client";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/components/theme-provider";

export function ThemeToggle({ variant = "default" }: { variant?: "default" | "glass" }) {
  const { isLight, setTheme } = useTheme();
  const isGlass = variant === "glass";

  return (
    <div
      className={`flex items-center gap-1 rounded-full border p-1 shadow-sm backdrop-blur-xl transition ${
        isGlass
          ? isLight
            ? "border-black/10 bg-white/70 text-[var(--muted-foreground)]"
            : "border-white/18 bg-white/8 text-white/78"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]"
      }`}
      aria-label="Light and dark mode"
    >
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-label="Light mode"
        className={`flex size-9 items-center justify-center rounded-full transition ${
          isLight
            ? "bg-[var(--gold)] text-[var(--foreground)]"
            : isGlass
              ? "hover:bg-white/12 hover:text-white"
              : "hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
        }`}
      >
        <Sun className="size-4" />
      </button>
      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-label="Dark mode"
        className={`flex size-9 items-center justify-center rounded-full transition ${
          !isLight
            ? "bg-[var(--primary)] text-white"
            : isGlass
              ? "hover:bg-black/8 hover:text-[var(--foreground)]"
              : "hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
        }`}
      >
        <Moon className="size-4" />
      </button>
    </div>
  );
}
