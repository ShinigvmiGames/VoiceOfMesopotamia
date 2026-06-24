import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { findOrganization, organizations } from "@/lib/data";
import { formatNumber } from "@/lib/utils";

export function generateStaticParams() {
  return organizations.map((organization) => ({ id: organization.id }));
}

export default async function OrganizationProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const organization = findOrganization(id);

  return (
    <AppShell
      eyebrow="Organisationsprofil"
      title={organization.name}
      description={organization.description}
      action={
        <Button asChild variant="secondary">
          <Link href="/organizations">
            <ArrowLeft className="size-4" />
            Zurück
          </Link>
        </Button>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <Card className="p-6 hover:translate-y-0">
          <div className="flex items-start gap-4">
            <div className="flex size-16 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
              <Building2 className="size-8" />
            </div>
            <div>
              <Badge
                variant={
                  organization.status === "Verifiziert"
                    ? "success"
                    : organization.status === "Neu"
                      ? "gold"
                      : "outline"
                }
              >
                {organization.status}
              </Badge>
              <p className="mt-3 text-sm font-semibold text-[var(--foreground)]">
                {organization.type} - {organization.regionFocus}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 border-t border-[var(--border)] pt-6">
            <InfoRow
              icon={MapPin}
              label="Standort"
              value={`${organization.city}, ${organization.country}`}
            />
            <InfoRow
              icon={Users}
              label="Mitgliederzahl"
              value={formatNumber(organization.members)}
            />
            <InfoRow
              icon={UserRound}
              label="Ansprechpartner"
              value={organization.representative}
            />
            <InfoRow icon={Mail} label="E-Mail" value={organization.email} />
            <InfoRow icon={Phone} label="Telefon" value={organization.phone} />
          </div>
        </Card>

        <div className="grid gap-6">
          <Card className="p-6 hover:translate-y-0">
            <CardTitle>Beschreibung</CardTitle>
            <CardDescription className="mt-3 text-base">
              {organization.description}
            </CardDescription>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Metric label="Typ" value={organization.type} />
              <Metric label="Region" value={organization.regionFocus} />
              <Metric label="Kontakt" value={organization.contact} />
            </div>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6 hover:translate-y-0">
              <CardTitle>Programme</CardTitle>
              <div className="mt-5 grid gap-3">
                {organization.programs.map((program) => (
                  <div
                    key={program}
                    className="flex items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <CheckCircle2 className="size-5 text-[var(--primary)]" />
                    <span className="font-semibold text-[var(--foreground)]">
                      {program}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 hover:translate-y-0">
              <CardTitle>Aktuelle Bedarfe</CardTitle>
              <div className="mt-5 flex flex-wrap gap-2">
                {organization.needs.map((need) => (
                  <Badge key={need} variant="gold">
                    {need}
                  </Badge>
                ))}
              </div>
              <div className="mt-6 rounded-lg bg-[var(--muted)] p-4">
                <p className="text-sm leading-6 text-[var(--muted-foreground)]">
                  Bedarfe können später automatisch mit passenden Mitgliedern,
                  Fachleuten und Unterstützern gematcht werden.
                </p>
              </div>
            </Card>
          </div>

          <Card className="p-6 hover:translate-y-0">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle>Vertrauensstatus</CardTitle>
                <CardDescription className="mt-2">
                  Organisationsprofile werden durch Admins geprüft und mit Rollen,
                  Ansprechpartnern und Kontaktwegen freigegeben.
                </CardDescription>
              </div>
              <Button>
                <ShieldCheck className="size-4" />
                Prüfakte öffnen
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-md bg-[var(--primary-soft)] p-2 text-[var(--primary)]">
        <Icon className="size-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase text-[var(--muted-foreground)]">
          {label}
        </p>
        <p className="mt-1 break-words text-sm font-semibold text-[var(--foreground)]">
          {value}
        </p>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      <p className="text-xs font-semibold uppercase text-[var(--muted-foreground)]">
        {label}
      </p>
      <p className="mt-2 font-semibold text-[var(--foreground)]">{value}</p>
    </div>
  );
}
