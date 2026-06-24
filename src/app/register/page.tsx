import Link from "next/link";
import { ArrowLeft, Building2, Users } from "lucide-react";

import { RegistrationFlow } from "@/components/directories/registration-flow";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <SiteHeader minimal />
      <main className="container-page py-10">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <Badge>Mehrstufige Registrierung</Badge>
            <h1 className="mt-4 text-4xl font-semibold text-[var(--foreground)] md:text-5xl">
              Ein Onboarding, das Vertrauen von Anfang an sichtbar macht.
            </h1>
            <p className="mt-4 text-base leading-7 text-[var(--muted-foreground)]">
              Die Registrierung fragt nur relevante Informationen ab und erklärt
              gleichzeitig, welche Angaben öffentlich, intern oder geschützt bleiben.
            </p>
          </div>
          <div className="flex gap-3">
            <Button asChild variant="secondary">
              <Link href="/">
                <ArrowLeft className="size-4" />
                Zur Landingpage
              </Link>
            </Button>
          </div>
        </div>

        <RegistrationFlow />

        <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
            <Users className="mb-3 size-5 text-[var(--primary)]" />
            <h2 className="font-semibold text-[var(--foreground)]">Für Einzelpersonen</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
              Profile für Fachleute, Freiwillige, Unterstützer, Studierende und
              Gemeindemitglieder.
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
            <Building2 className="mb-3 size-5 text-[var(--primary)]" />
            <h2 className="font-semibold text-[var(--foreground)]">Für Organisationen</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
              Verifizierte Profile für Vereine, Kirchen, NGOs, Parteien und
              Institutionen mit Ansprechpartnern.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
