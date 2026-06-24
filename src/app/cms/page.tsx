import {
  CheckCircle2,
  Eye,
  FilePenLine,
  HelpCircle,
  ImageIcon,
  LayoutTemplate,
  Save,
  Type,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { faqs } from "@/lib/data";

const contentBlocks: Array<[string, string, LucideIcon]> = [
  ["Mission Statement", "Landingpage Modul", LayoutTemplate],
  ["Community Statistik", "Zahlenblock", CheckCircle2],
  ["Kontaktbereich", "Call-to-Action", FilePenLine],
  ["Transparenzhinweis", "Finanzierungsbereich", Eye],
];

export default function CmsPage() {
  return (
    <AppShell
      eyebrow="CMS Vorschau"
      title="Inhalte verwalten, ohne die Produktstruktur anzufassen."
      description="Die CMS-Oberfläche demonstriert, wie Landingpage, FAQ und redaktionelle Inhalte später durch berechtigte Teams gepflegt werden können."
      action={
        <Button>
          <Save className="size-4" />
          Entwurf speichern
        </Button>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="p-6 hover:translate-y-0">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Landingpage bearbeiten</CardTitle>
              <CardDescription className="mt-2">
                Hero, Mission, Vision und Kontaktbereich als redaktionelle Module.
              </CardDescription>
            </div>
            <Badge variant="gold">Entwurf</Badge>
          </div>
          <div className="grid gap-5">
            <FieldBlock
              icon={Type}
              label="Hero Headline"
              helper="Primäre Aussage auf der Startseite"
            >
              <Input defaultValue="Voice of Mesopotamia" />
            </FieldBlock>
            <FieldBlock
              icon={FilePenLine}
              label="Hero Text"
              helper="Marketing-Text für Investoren und Community Stakeholder"
            >
              <Textarea defaultValue="Eine professionelle Plattform, die die weltweite assyrisch/chaldäisch/aramäische Gemeinschaft verbindet: Menschen, Organisationen, Expertise und Projekte in einem vertrauenswürdigen Netzwerk." />
            </FieldBlock>
            <FieldBlock
              icon={ImageIcon}
              label="Hero Asset"
              helper="Aktives Bild für die erste Ansicht"
            >
              <div className="rounded-lg border border-[var(--border)] bg-[var(--muted)] p-4 text-sm font-semibold text-[var(--foreground)]">
                /mesopotamia-network.png
              </div>
            </FieldBlock>
          </div>
        </Card>

        <Card className="p-6 hover:translate-y-0">
          <CardTitle>Inhaltsstatus</CardTitle>
          <div className="mt-5 grid gap-3">
            {[
              ["Landingpage", "12 Module", "Aktuell"],
              ["FAQ", "5 Einträge", "Review"],
              ["Organisationstexte", "20 Profile", "Aktuell"],
              ["Rechtliche Seiten", "3 Entwürfe", "Offen"],
            ].map(([title, detail, status]) => (
              <div
                key={title}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">{title}</p>
                    <p className="mt-1 text-sm text-[var(--muted-foreground)]">{detail}</p>
                  </div>
                  <Badge variant={status === "Aktuell" ? "success" : "outline"}>
                    {status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
          <Button className="mt-5 w-full" variant="secondary">
            <Eye className="size-4" />
            Vorschau ansehen
          </Button>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="p-6 hover:translate-y-0">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <CardTitle>FAQ verwalten</CardTitle>
              <CardDescription className="mt-2">
                Häufige Fragen können strukturiert bearbeitet, sortiert und
                freigegeben werden.
              </CardDescription>
            </div>
            <Button variant="secondary" size="sm">
              <HelpCircle className="size-4" />
              Neuer Eintrag
            </Button>
          </div>
          <div className="grid gap-3">
            {faqs.slice(0, 4).map((faq, index) => (
              <div
                key={faq.question}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex size-8 items-center justify-center rounded-md bg-[var(--primary-soft)] text-sm font-bold text-[var(--primary)]">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-[var(--foreground)]">
                      {faq.question}
                    </p>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--muted-foreground)]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 hover:translate-y-0">
          <CardTitle>Inhalte verwalten</CardTitle>
          <CardDescription className="mt-2">
            Beispielhafte Content-Blöcke für spätere Redaktion, Freigabe und
            Veröffentlichung.
          </CardDescription>
          <div className="mt-6 grid gap-4">
            {contentBlocks.map(([title, detail, Icon]) => (
              <div
                key={title}
                className="flex items-center justify-between gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-md bg-[var(--gold-soft)] p-2 text-[var(--gold-strong)]">
                    <Icon className="size-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">
                      {title}
                    </p>
                    <p className="text-sm text-[var(--muted-foreground)]">
                      {detail}
                    </p>
                  </div>
                </div>
                <Button variant="secondary" size="sm">
                  Bearbeiten
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function FieldBlock({
  icon: Icon,
  label,
  helper,
  children,
}: {
  icon: LucideIcon;
  label: string;
  helper: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="mb-3 flex items-start gap-3">
        <div className="rounded-md bg-[var(--primary-soft)] p-2 text-[var(--primary)]">
          <Icon className="size-4" />
        </div>
        <div>
          <p className="font-semibold text-[var(--foreground)]">{label}</p>
          <p className="text-sm text-[var(--muted-foreground)]">{helper}</p>
        </div>
      </div>
      {children}
    </div>
  );
}
