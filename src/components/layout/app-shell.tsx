import Link from "next/link";
import type { ReactNode } from "react";
import {
  Building2,
  FilePenLine,
  Gauge,
  LayoutDashboard,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";

const appLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/members", label: "Mitglieder", icon: Users },
  { href: "/organizations", label: "Organisationen", icon: Building2 },
  { href: "/search", label: "Suche", icon: Search },
  { href: "/admin", label: "Admin", icon: ShieldCheck },
  { href: "/cms", label: "CMS", icon: FilePenLine },
];

export function AppShell({
  children,
  title,
  description,
  eyebrow,
  action,
}: {
  children: ReactNode;
  title: string;
  description: string;
  eyebrow?: string;
  action?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <SiteHeader />
      <main className="container-page grid gap-6 py-8 lg:grid-cols-[250px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 shadow-sm">
            <div className="mb-3 flex items-center gap-2 rounded-md bg-[var(--muted)] px-3 py-3">
              <Gauge className="size-4 text-[var(--primary)]" />
              <span className="text-sm font-semibold text-[var(--foreground)]">
                Workspace
              </span>
            </div>
            <nav className="grid gap-1">
              {appLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold text-[var(--muted-foreground)] transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                  >
                    <Icon className="size-4" />
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>
        <section className="min-w-0 space-y-6">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm md:flex md:items-end md:justify-between md:gap-8">
            <div className="max-w-3xl">
              {eyebrow ? (
                <p className="text-sm font-semibold uppercase text-[var(--primary)]">
                  {eyebrow}
                </p>
              ) : null}
              <h1 className="mt-2 text-3xl font-semibold text-[var(--foreground)] md:text-4xl">
                {title}
              </h1>
              <p className="mt-3 text-base leading-7 text-[var(--muted-foreground)]">
                {description}
              </p>
            </div>
            {action ? <div className="mt-5 md:mt-0">{action}</div> : null}
          </div>
          {children}
        </section>
      </main>
    </div>
  );
}
