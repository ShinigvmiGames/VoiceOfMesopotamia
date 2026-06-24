import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Clock3,
  FileWarning,
  ShieldCheck,
  UserCheck,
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

const moderationItems: Array<[string, string, LucideIcon]> = [
  ["Kontaktfreigabe", "2 sensible Kontaktanfragen prüfen", AlertTriangle],
  ["Rollenwechsel", "3 Mitglieder möchten Organisationen verwalten", UserCheck],
  ["Inhaltsmeldung", "FAQ-Text wartet auf Freigabe", Clock3],
  ["Neue Organisation", "Nachweise vollständig eingereicht", Building2],
];

export default function AdminPage() {
  const pendingOrganizations = organizations.filter(
    (organization) => organization.status !== "Verifiziert",
  );
  const pendingMembers = members.filter((member) => !member.verified);

  return (
    <AppShell
      eyebrow="Admin Dashboard"
      title="Professionelle Verwaltung für Vertrauen, Qualität und Sicherheit."
      description="Administratoren prüfen Organisationen, verwalten Nutzerrollen, moderieren Hinweise und beobachten Community-Statistiken."
      action={
        <Button>
          <ShieldCheck className="size-4" />
          Prüfprotokoll exportieren
        </Button>
      }
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Benutzer"
          value="50"
          detail="Profile in der lokalen Demo-Datenbasis"
          icon={Users}
        />
        <StatCard
          label="Org-Freigaben"
          value={String(pendingOrganizations.length)}
          detail="Organisationen warten auf Review oder Nachweise"
          icon={Building2}
          tone="gold"
        />
        <StatCard
          label="Moderation"
          value="4"
          detail="Hinweise, Sichtbarkeit und Rollenänderungen"
          icon={FileWarning}
          tone="rose"
        />
        <StatCard
          label="Systemstatus"
          value="99,9%"
          detail="simulierter Betriebsstatus für die Präsentation"
          icon={CheckCircle2}
          tone="slate"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="p-6 hover:translate-y-0">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Benutzerverwaltung</CardTitle>
              <CardDescription className="mt-2">
                Rollen, Verifizierung und Sichtbarkeitsstufen auf einen Blick.
              </CardDescription>
            </div>
            <Badge variant="outline">{pendingMembers.length} Profile in Prüfung</Badge>
          </div>
          <div className="overflow-hidden rounded-lg border border-[var(--border)]">
            <table className="w-full min-w-[760px] border-collapse bg-[var(--surface)] text-left text-sm">
              <thead className="bg-[var(--muted)] text-xs uppercase text-[var(--muted-foreground)]">
                <tr>
                  <th className="px-4 py-3">Mitglied</th>
                  <th className="px-4 py-3">Rolle</th>
                  <th className="px-4 py-3">Standort</th>
                  <th className="px-4 py-3">Sichtbarkeit</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {members.slice(0, 8).map((member, index) => (
                  <tr key={member.id} className="border-t border-[var(--border)]">
                    <td className="px-4 py-3">
                      <Link
                        href={`/members/${member.id}`}
                        className="flex items-center gap-3"
                      >
                        <Avatar name={member.name} index={index} className="size-9" />
                        <span className="font-semibold text-[var(--foreground)]">
                          {member.name}
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-[var(--muted-foreground)]">
                      {member.role}
                    </td>
                    <td className="px-4 py-3 text-[var(--muted-foreground)]">
                      {member.currentCity}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="outline">{member.visibility}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={member.verified ? "success" : "gold"}>
                        {member.verified ? "Verifiziert" : "Prüfung"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-6 hover:translate-y-0">
          <CardTitle>Moderation Queue</CardTitle>
          <div className="mt-5 grid gap-3">
            {moderationItems.map(([title, detail, Icon]) => (
              <div
                key={title}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-md bg-[var(--gold-soft)] p-2 text-[var(--gold-strong)]">
                    <Icon className="size-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">
                      {title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">
                      {detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6 hover:translate-y-0">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>Organisationsfreigaben</CardTitle>
            <CardDescription className="mt-2">
              Authentizität, Ansprechpartner und Kontaktinformationen prüfen.
            </CardDescription>
          </div>
          <Button variant="secondary">Alle Prüfungen anzeigen</Button>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {pendingOrganizations.slice(0, 6).map((organization) => (
            <div
              key={organization.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-[var(--foreground)]">
                    {organization.name}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                    {organization.type} - {organization.city}
                  </p>
                </div>
                <Badge variant={organization.status === "Neu" ? "gold" : "outline"}>
                  {organization.status}
                </Badge>
              </div>
              <div className="mt-4 flex gap-2">
                <Button size="sm">Freigeben</Button>
                <Button size="sm" variant="secondary">
                  Prüfen
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
