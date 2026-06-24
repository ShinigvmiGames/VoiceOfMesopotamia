import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  Globe2,
  Languages,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { findMember, members } from "@/lib/data";

export function generateStaticParams() {
  return members.map((member) => ({ id: member.id }));
}

export default async function MemberProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const member = findMember(id);
  const index = members.findIndex((item) => item.id === member.id);

  return (
    <AppShell
      eyebrow="Benutzerprofil"
      title={member.name}
      description={member.bio}
      action={
        <Button asChild variant="secondary">
          <Link href="/members">
            <ArrowLeft className="size-4" />
            Zurück
          </Link>
        </Button>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Card className="p-6 hover:translate-y-0">
          <div className="flex flex-col items-center text-center">
            <Avatar name={member.name} index={index} className="size-28 text-3xl" />
            <h2 className="mt-5 text-2xl font-semibold text-[var(--foreground)]">
              {member.name}
            </h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
              {member.profession}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Badge variant={member.verified ? "success" : "gold"}>
                {member.verified ? "Profil verifiziert" : "In Prüfung"}
              </Badge>
              <Badge variant="outline">{member.visibility}</Badge>
            </div>
          </div>

          <div className="mt-8 grid gap-4 border-t border-[var(--border)] pt-6">
            <InfoRow icon={MapPin} label="Herkunft" value={member.origin} />
            <InfoRow
              icon={Globe2}
              label="Wohnort"
              value={`${member.currentCity}, ${member.country}`}
            />
            <InfoRow icon={BriefcaseBusiness} label="Rolle" value={member.role} />
            <InfoRow icon={Mail} label="Verfügbarkeit" value={member.availability} />
          </div>
        </Card>

        <div className="grid gap-6">
          <Card className="p-6 hover:translate-y-0">
            <CardTitle>Fähigkeiten und Interessen</CardTitle>
            <CardDescription className="mt-2">
              Strukturierte Angaben erleichtern Matching, Kontaktaufnahme und
              Projektplanung.
            </CardDescription>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <TagPanel title="Fähigkeiten" icon={Sparkles} items={member.skills} />
              <TagPanel title="Interessen" icon={ShieldCheck} items={member.interests} />
              <TagPanel title="Sprachen" icon={Languages} items={member.languages} />
              <TagPanel
                title="Organisationen"
                icon={Building2}
                items={member.organizations}
              />
            </div>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6 hover:translate-y-0">
              <CardTitle>Community Kontext</CardTitle>
              <p className="mt-4 text-sm leading-7 text-[var(--muted-foreground)]">
                {member.name} ist Teil eines globalen Kompetenznetzwerks, das
                Expertise aus Diaspora und Heimatregionen gezielt verfügbar macht.
              </p>
              <div className="mt-5 rounded-lg bg-[var(--muted)] p-4">
                <p className="text-sm font-semibold text-[var(--foreground)]">
                  {member.impact}
                </p>
              </div>
            </Card>

            <Card className="p-6 hover:translate-y-0">
              <CardTitle>Kontaktoptionen</CardTitle>
              <div className="mt-5 grid gap-3">
                <Button>
                  <Mail className="size-4" />
                  Sichere Nachricht senden
                </Button>
                <Button variant="secondary">
                  <Building2 className="size-4" />
                  Organisationen ansehen
                </Button>
              </div>
              <p className="mt-4 text-xs leading-5 text-[var(--muted-foreground)]">
                Direkte Kontaktdaten werden abhängig von Sichtbarkeit und Zustimmung
                freigegeben.
              </p>
            </Card>
          </div>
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
      <div>
        <p className="text-xs font-semibold uppercase text-[var(--muted-foreground)]">
          {label}
        </p>
        <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">{value}</p>
      </div>
    </div>
  );
}

function TagPanel({
  title,
  icon: Icon,
  items,
}: {
  title: string;
  icon: LucideIcon;
  items: string[];
}) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="mb-4 flex items-center gap-2">
        <Icon className="size-4 text-[var(--primary)]" />
        <h3 className="font-semibold text-[var(--foreground)]">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item} variant="slate">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}
