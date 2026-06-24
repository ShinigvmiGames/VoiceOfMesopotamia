"use client";

import { useLanguage, type LanguageCode } from "@/components/language-provider";
import { useTheme } from "@/components/theme-provider";

export function LanguageSwitcher({
  variant = "default",
  showLabel = true,
}: {
  variant?: "default" | "glass";
  showLabel?: boolean;
}) {
  const { language, setLanguage } = useLanguage();
  const { isLight } = useTheme();
  const isGlass = variant === "glass";
  const label = language === "de" ? "Sprache" : "Language";

  return (
    <div
      className={`flex items-center gap-1 rounded-full border p-1 text-xs font-semibold shadow-sm backdrop-blur-xl transition ${
        isGlass
          ? isLight
            ? "border-black/10 bg-white/70 text-[var(--muted-foreground)]"
            : "border-white/18 bg-white/8 text-white/78"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]"
      }`}
      aria-label={label}
    >
      {showLabel ? <span className="hidden px-3 sm:inline">{label}</span> : null}
      {(["de", "en"] as const).map((item: LanguageCode) => (
        <button
          key={item}
          type="button"
          aria-label={item === "de" ? "Deutsch aktivieren" : "Enable English"}
          aria-pressed={language === item}
          onClick={() => setLanguage(item)}
          className={`flex h-9 min-w-10 items-center justify-center rounded-full px-3 transition ${
            language === item
              ? isGlass
                ? isLight
                  ? "bg-[var(--foreground)] text-white"
                  : "bg-white text-[var(--foreground)]"
                : "bg-[var(--foreground)] text-[var(--surface)]"
              : isGlass
                ? isLight
                  ? "hover:bg-black/8 hover:text-[var(--foreground)]"
                  : "hover:bg-white/12 hover:text-white"
                : "hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
          }`}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
