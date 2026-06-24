import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock3,
  Globe2,
  MapPin,
  MessageSquare,
  Search,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { members, organizations } from "@/lib/data";
import { formatNumber } from "@/lib/utils";

const quickActions: Array<[string, string, LucideIcon]> = [
  ["Mitglied finden", "/members", Search],
  ["Organisation prüfen", "/organizations", Building2],
  ["Admin öffnen", "/admin", ShieldCheck],
  ["CMS bearbeiten", "/cms", MessageSquare],
];

const regionActivity: Array<[string, number, string]> = [
  ["Deutschland", 18, "Starkes Vereins- und Berufsnetzwerk"],
  ["USA & Kanada", 9, "Fundraising, Gesundheit, Bildung"],
  ["Skandinavien", 6, "Jugendnetzwerke und technische Beratung"],
  ["Heimatregionen", 5, "Wiederaufbau, Infrastruktur, lokale Koordination"],
];

const operationalTasks: Array<[string, string, string]> = [
  ["Organisationsprofil prüfen", "European Mesopotamia Advocacy Office", "Heute"],
  ["FAQ Änderung freigeben", "Landingpage Inhalte", "Morgen"],
  ["Neue Profile moderieren", "7 Profile warten auf Review", "Diese Woche"],
  ["Projektbedarf matchen", "Schulrenovierung Ninive-Ebene", "Offen"],
];

export default function DashboardPage() {
  const verifiedOrganizations = organizations.filter(
    (organization) => organization.status === "Verifiziert",
  ).length;

  return (
    <AppShell
      eyebrow="Benutzer Dashboard"
      title="Guten Tag, Miriam"
      description="Dein persönliches Lagebild für Community, Organisationen, Projektbedarfe und anstehende Prüfungen."
      action={
        <Button asChild>
          <Link href="/search">
            Zentrale Suche
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      }
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Mitglieder"
          value={formatNumber(members.length)}
          detail="kuratierte Demo-Profile mit Berufen, Skills und Herkunft"
          icon={Users}
        />
        <StatCard
          label="Organisationen"
          value={formatNumber(organizations.length)}
          detail={`${verifiedOrganizations} davon bereits verifiziert`}
          icon={Building2}
          tone="gold"
        />
        <StatCard
          label="Länder"
          value="19"
          detail="aktive Diaspora- und Heimatstandorte in den Mock-Daten"
          icon={Globe2}
          tone="slate"
        />
        <StatCard
          label="Offene Prüfungen"
          value="7"
          detail="Organisationen, Profile und Inhaltsfreigaben"
          icon={ShieldCheck}
          tone="rose"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="p-6 hover:translate-y-0">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <CardTitle>Community Übersicht</CardTitle>
              <CardDescription className="mt-2">
                Regionale Aktivität, neue Profile und Organisationen im Blick.
              </CardDescription>
            </div>
            <Badge variant="success">Live Demo</Badge>
          </div>
          <div className="grid gap-3">
            {regionActivity.map(([region, value, detail]) => (
              <div
                key={region}
                className="grid gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-[180px_1fr_auto] md:items-center"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="size-5 text-[var(--primary)]" />
                  <span className="font-semibold text-[var(--foreground)]">
                    {region}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[var(--muted)]">
                  <div
                    className="h-full rounded-full bg-[var(--primary)]"
                    style={{ width: `${value * 4}%` }}
                  />
                </div>
                <p className="text-sm text-[var(--muted-foreground)]">
                  {value} Profile - {detail}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 hover:translate-y-0">
          <CardTitle>Schnellzugriffe</CardTitle>
          <CardDescription className="mt-2">
            Häufige Aufgaben im Community-Betrieb.
          </CardDescription>
          <div className="mt-6 grid gap-3">
            {quickActions.map(([label, href, Icon]) => (
              <Link
                key={href}
                href={href}
                className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex items-center gap-3 font-semibold text-[var(--foreground)]">
                  <Icon className="size-5 text-[var(--primary)]" />
                  {label}
                </span>
                <ArrowRight className="size-4 text-[var(--muted-foreground)]" />
              </Link>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="p-6 hover:translate-y-0">
          <CardTitle>Neue Mitglieder</CardTitle>
          <div className="mt-5 grid gap-4">
            {members.slice(0, 5).map((member, index) => (
              <Link
                key={member.id}
                href={`/members/${member.id}`}
                className="flex items-center gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:bg-[var(--muted)]"
              >
                <Avatar name={member.name} index={index} className="size-11" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[var(--foreground)]">{member.name}</p>
                  <p className="truncate text-sm text-[var(--muted-foreground)]">
                    {member.profession} - {member.currentCity}
                  </p>
                </div>
                <Badge variant={member.verified ? "success" : "gold"}>
                  {member.verified ? "Verifiziert" : "Prüfung"}
                </Badge>
              </Link>
            ))}
          </div>
        </Card>

        <Card className="p-6 hover:translate-y-0">
          <CardTitle>Operative Aufgaben</CardTitle>
          <div className="mt-5 grid gap-4">
            {operationalTasks.map(([task, detail, due], index) => (
              <div
                key={task}
                className="flex items-start gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <div className="mt-1 rounded-md bg-[var(--primary-soft)] p-2 text-[var(--primary)]">
                  {index < 2 ? (
                    <Clock3 className="size-4" />
                  ) : (
                    <CheckCircle2 className="size-4" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[var(--foreground)]">{task}</p>
                  <p className="mt-1 text-sm text-[var(--muted-foreground)]">{detail}</p>
                </div>
                <Badge variant="outline">{due}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
