import { Building2, FileCheck2 } from "lucide-react";

import { OrganizationDirectory } from "@/components/directories/organization-directory";
import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { organizations } from "@/lib/data";

export default function OrganizationsPage() {
  return (
    <AppShell
      eyebrow="Organisationsverzeichnis"
      title="Vereine, Kirchen, NGOs und Parteien in einer geprüften Struktur."
      description="Organisationen erhalten eigene Profile mit Beschreibung, Ansprechpartnern, Standort, Mitgliederzahl und Kontaktinformationen."
      action={
        <Button>
          <FileCheck2 className="size-4" />
          Organisation einreichen
        </Button>
      }
    >
      <div className="flex flex-wrap items-center gap-3">
        <Badge>
          <Building2 className="mr-1 size-3.5" />
          {organizations.length} Beispielorganisationen
        </Badge>
        <Badge variant="outline">20 Mindestorganisationen erfüllt</Badge>
        <Badge variant="gold">Verifizierung vorbereitet</Badge>
      </div>
      <OrganizationDirectory />
    </AppShell>
  );
}
