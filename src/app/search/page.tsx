import { Filter, Search } from "lucide-react";

import { GlobalSearch } from "@/components/directories/global-search";
import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function SearchPage() {
  return (
    <AppShell
      eyebrow="Suchfunktion"
      title="Eine zentrale Suchmaschine für Personen, Organisationen und Projektbedarfe."
      description="Die Demo zeigt, wie Nutzer nach Fähigkeiten, Regionen, Rollen, Interessen und Organisationen suchen können, ohne durch öffentliche Beiträge scrollen zu müssen."
      action={
        <Button variant="secondary">
          <Filter className="size-4" />
          Erweiterte Filter
        </Button>
      }
    >
      <div className="flex flex-wrap items-center gap-3">
        <Badge>
          <Search className="mr-1 size-3.5" />
          Personen und Organisationen
        </Badge>
        <Badge variant="gold">Matching vorbereitet</Badge>
        <Badge variant="outline">Keine externe Suche</Badge>
      </div>
      <GlobalSearch />
    </AppShell>
  );
}
