import Link from "next/link";
import { ArrowRight, LockKeyhole, Mail, ShieldCheck, type LucideIcon } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const trustSignals: Array<[string, LucideIcon]> = [
  ["2FA vorbereitet", ShieldCheck],
  ["Rollenbasiert", LockKeyhole],
  ["DSGVO-fähig", Mail],
];

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <SiteHeader minimal />
      <main className="container-page grid min-h-[calc(100vh-80px)] items-center gap-10 py-12 lg:grid-cols-[1fr_460px]">
        <section className="max-w-2xl slide-up">
          <Badge>Gesicherter Zugang</Badge>
          <h1 className="mt-5 text-5xl font-semibold leading-tight text-[var(--foreground)]">
            Willkommen zurück im Community Workspace.
          </h1>
          <p className="mt-5 text-lg leading-8 text-[var(--muted-foreground)]">
            Melde dich an, um Mitglieder, Organisationen, Projektbedarfe und
            administrative Aufgaben in einem strukturierten Umfeld zu verwalten.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {trustSignals.map(([label, Icon]) => (
              <div
                key={label}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <Icon className="mb-3 size-5 text-[var(--primary)]" />
                <p className="text-sm font-semibold text-[var(--foreground)]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <Card className="p-7 hover:translate-y-0">
          <div className="mb-8">
            <Logo />
            <h2 className="mt-8 text-2xl font-semibold text-[var(--foreground)]">
              Login
            </h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
              Demo-Zugang für Produktpräsentationen und Stakeholder-Reviews.
            </p>
          </div>
          <form className="grid gap-4">
            <Input defaultValue="demo@voiceofmesopotamia.org" type="email" />
            <Input defaultValue="voice-demo" type="password" />
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-[var(--muted-foreground)]">
                <input type="checkbox" defaultChecked className="accent-[var(--primary)]" />
                Angemeldet bleiben
              </label>
              <Link href="/login" className="font-semibold text-[var(--primary)]">
                Passwort vergessen?
              </Link>
            </div>
            <Button asChild size="lg" className="mt-2">
              <Link href="/dashboard">
                Zum Dashboard
                <ArrowRight className="size-5" />
              </Link>
            </Button>
          </form>
          <div className="mt-6 rounded-lg bg-[var(--muted)] p-4 text-sm leading-6 text-[var(--muted-foreground)]">
            Neue Organisation registrieren?{" "}
            <Link href="/register" className="font-semibold text-[var(--primary)]">
              Onboarding starten
            </Link>
          </div>
        </Card>
      </main>
    </div>
  );
}
