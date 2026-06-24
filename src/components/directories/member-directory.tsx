"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Filter, Search, SlidersHorizontal } from "lucide-react";

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { countries, members, origins, professions } from "@/lib/data";

export function MemberDirectory() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("Alle Länder");
  const [origin, setOrigin] = useState("Alle Regionen");
  const [profession, setProfession] = useState("Alle Berufe");

  const filteredMembers = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return members.filter((member) => {
      const matchesQuery =
        !needle ||
        [
          member.name,
          member.profession,
          member.currentCity,
          member.country,
          member.origin,
          ...member.skills,
          ...member.interests,
          ...member.languages,
          ...member.organizations,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle);

      return (
        matchesQuery &&
        (country === "Alle Länder" || member.country === country) &&
        (origin === "Alle Regionen" || member.origin === origin) &&
        (profession === "Alle Berufe" || member.profession === profession)
      );
    });
  }, [country, origin, profession, query]);

  return (
    <div className="space-y-5">
      <Card className="p-4 hover:translate-y-0">
        <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          <label className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, Beruf, Fähigkeit oder Organisation suchen"
              className="pl-10"
            />
          </label>
          <Select value={country} onChange={(event) => setCountry(event.target.value)}>
            <option>Alle Länder</option>
            {countries.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
          <Select value={origin} onChange={(event) => setOrigin(event.target.value)}>
            <option>Alle Regionen</option>
            {origins.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
          <Select
            value={profession}
            onChange={(event) => setProfession(event.target.value)}
          >
            <option>Alle Berufe</option>
            {professions.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
          <Button
            variant="secondary"
            type="button"
            onClick={() => {
              setQuery("");
              setCountry("Alle Länder");
              setOrigin("Alle Regionen");
              setProfession("Alle Berufe");
            }}
          >
            <SlidersHorizontal className="size-4" />
            Zurücksetzen
          </Button>
        </div>
      </Card>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--muted-foreground)]">
          <Filter className="size-4 text-[var(--primary)]" />
          {filteredMembers.length} Mitglieder gefunden
        </div>
        <Badge variant="outline">Sichtbarkeit respektiert</Badge>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {filteredMembers.map((member, index) => (
          <Link key={member.id} href={`/members/${member.id}`}>
            <Card className="h-full p-5">
              <div className="flex gap-4">
                <Avatar name={member.name} index={index} className="size-14" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-semibold text-[var(--foreground)]">
                        {member.name}
                      </h2>
                      <p className="text-sm leading-6 text-[var(--muted-foreground)]">
                        {member.profession} - {member.currentCity}, {member.country}
                      </p>
                    </div>
                    <Badge variant={member.verified ? "success" : "gold"}>
                      {member.verified ? "Verifiziert" : "In Prüfung"}
                    </Badge>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge>{member.origin}</Badge>
                    {member.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="slate">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
                    <p className="line-clamp-1 text-sm text-[var(--muted-foreground)]">
                      {member.organizations[0]}
                    </p>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--primary)]">
                      Profil
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
