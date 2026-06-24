"use client";

import Link from "next/link";
import { Menu, ShieldCheck } from "lucide-react";

import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const mainLinks = [
  { href: "/dashboard", label: { de: "Dashboard", en: "Dashboard" } },
  { href: "/members", label: { de: "Mitglieder", en: "Members" } },
  { href: "/organizations", label: { de: "Organisationen", en: "Organizations" } },
  { href: "/search", label: { de: "Suche", en: "Search" } },
  { href: "/admin", label: { de: "Admin", en: "Admin" } },
  { href: "/cms", label: { de: "CMS", en: "CMS" } },
];

export function SiteHeader({ minimal = false }: { minimal?: boolean }) {
  const { language } = useLanguage();
  const labels = {
    login: language === "de" ? "Login" : "Login",
    register: language === "de" ? "Registrieren" : "Register",
    trust:
      language === "de"
        ? "DSGVO-fähige Produktvision"
        : "GDPR-ready product vision",
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-xl">
      <div className="container-page flex min-h-20 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex items-center gap-2">
            <LanguageSwitcher showLabel={false} />
            <ThemeToggle />
          </div>
          <Logo />
        </div>

        {!minimal ? (
          <nav className="hidden items-center gap-1 xl:flex">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-semibold text-[var(--muted-foreground)] transition hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
              >
                {link.label[language]}
              </Link>
            ))}
          </nav>
        ) : null}

        <div className="hidden items-center gap-3 md:flex">
          <div className="hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--muted-foreground)] lg:flex">
            <ShieldCheck className="size-4 text-[var(--primary)]" />
            {labels.trust}
          </div>
          <Button asChild variant="secondary" size="sm">
            <Link href="/login">{labels.login}</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/register">{labels.register}</Link>
          </Button>
        </div>

        {!minimal ? (
          <details className="group relative md:hidden">
            <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]">
              <Menu className="size-5" />
            </summary>
            <div className="absolute right-0 mt-3 w-64 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xl">
              <div className="grid gap-1">
                {mainLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-md px-3 py-2 text-sm font-semibold text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                  >
                    {link.label[language]}
                  </Link>
                ))}
                <div className="mt-2 grid gap-2 border-t border-[var(--border)] pt-3">
                  <Button asChild variant="secondary" size="sm">
                    <Link href="/login">{labels.login}</Link>
                  </Button>
                  <Button asChild size="sm">
                    <Link href="/register">{labels.register}</Link>
                  </Button>
                </div>
              </div>
            </div>
          </details>
        ) : null}
      </div>
    </header>
  );
}
