import { Download, Users } from "lucide-react";

import { MemberDirectory } from "@/components/directories/member-directory";
import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { members } from "@/lib/data";

export default function MembersPage() {
  return (
    <AppShell
      eyebrow="Mitgliederverzeichnis"
      title="Menschen, Fähigkeiten und Herkunft strukturiert auffindbar machen."
      description="Das Verzeichnis demonstriert, wie Community-Mitglieder ohne Social-Media-Feed nach Expertise, Standort, Herkunftsregion und Organisation gefunden werden können."
      action={
        <Button variant="secondary">
          <Download className="size-4" />
          Export Vorschau
        </Button>
      }
    >
      <div className="flex flex-wrap items-center gap-3">
        <Badge>
          <Users className="mr-1 size-3.5" />
          {members.length} Beispielprofile
        </Badge>
        <Badge variant="outline">50 Mindestprofile erfüllt</Badge>
        <Badge variant="gold">Keine öffentliche Feed-Logik</Badge>
      </div>
      <MemberDirectory />
    </AppShell>
  );
}
