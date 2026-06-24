"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, MapPin, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { organizations, organizationTypes } from "@/lib/data";
import { formatNumber } from "@/lib/utils";

const countries = Array.from(
  new Set(organizations.map((organization) => organization.country)),
).sort();

export function OrganizationDirectory() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("Alle");
  const [country, setCountry] = useState("Alle Länder");

  const filteredOrganizations = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return organizations.filter((organization) => {
      const matchesQuery =
        !needle ||
        [
          organization.name,
          organization.type,
          organization.city,
          organization.country,
          organization.regionFocus,
          organization.description,
          ...organization.programs,
          ...organization.needs,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle);

      return (
        matchesQuery &&
        (type === "Alle" || organization.type === type) &&
        (country === "Alle Länder" || organization.country === country)
      );
    });
  }, [country, query, type]);

  return (
    <div className="space-y-5">
      <Card className="p-4 hover:translate-y-0">
        <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto]">
          <label className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Organisation, Standort, Programm oder Bedarf suchen"
              className="pl-10"
            />
          </label>
          <Select value={type} onChange={(event) => setType(event.target.value)}>
            {organizationTypes.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
          <Select value={country} onChange={(event) => setCountry(event.target.value)}>
            <option>Alle Länder</option>
            {countries.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
          <Button
            variant="secondary"
            type="button"
            onClick={() => {
              setQuery("");
              setType("Alle");
              setCountry("Alle Länder");
            }}
          >
            Zurücksetzen
          </Button>
        </div>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        {filteredOrganizations.map((organization) => (
          <Link key={organization.id} href={`/organizations/${organization.id}`}>
            <Card className="h-full overflow-hidden">
              <div className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-4 p-5">
                  <div className="flex gap-4">
                    <div className="flex size-12 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
                      <Building2 className="size-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-[var(--foreground)]">
                        {organization.name}
                      </h2>
                      <p className="mt-1 flex items-center gap-1 text-sm text-[var(--muted-foreground)]">
                        <MapPin className="size-4" />
                        {organization.city}, {organization.country}
                      </p>
                    </div>
                  </div>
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
                </div>
                <div className="px-5 pb-5">
                  <p className="text-sm leading-6 text-[var(--muted-foreground)]">
                    {organization.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge>{organization.type}</Badge>
                    <Badge variant="slate">{organization.regionFocus}</Badge>
                    <Badge variant="outline">
                      {formatNumber(organization.members)} Mitglieder
                    </Badge>
                  </div>
                </div>
                <div className="mt-auto flex items-center justify-between border-t border-[var(--border)] bg-[var(--muted)] px-5 py-4">
                  <span className="text-sm text-[var(--muted-foreground)]">
                    Ansprechpartner: {organization.representative}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--primary)]">
                    Profil
                    <ArrowRight className="size-4" />
                  </span>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {filteredOrganizations.length === 0 ? (
        <Card className="p-8 text-center hover:translate-y-0">
          <p className="text-sm font-semibold text-[var(--foreground)]">
            Keine Organisation gefunden
          </p>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            Passe die Filter an oder suche nach einem anderen Standort.
          </p>
        </Card>
      ) : null}
    </div>
  );
}
