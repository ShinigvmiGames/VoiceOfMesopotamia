"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { Building2, Search, Sparkles, UserRound } from "lucide-react";

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { members, organizations } from "@/lib/data";

export function GlobalSearch() {
  const [query, setQuery] = useState("Fördermittel Ninive Bildung");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const memberResults = members
      .filter((member) =>
        [
          member.name,
          member.profession,
          member.origin,
          member.country,
          ...member.skills,
          ...member.interests,
          ...member.organizations,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle.split(" ")[0] ?? ""),
      )
      .slice(0, 7);

    const organizationResults = organizations
      .filter((organization) =>
        [
          organization.name,
          organization.type,
          organization.regionFocus,
          organization.description,
          ...organization.programs,
          ...organization.needs,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle.split(" ")[0] ?? ""),
      )
      .slice(0, 6);

    return { memberResults, organizationResults };
  }, [query]);

  const suggested = [
    "Cybersecurity Datenschutz",
    "Wiederaufbau Wasser",
    "Jugend Mentoring Deutschland",
    "Kirche Familienhilfe",
  ];

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden hover:translate-y-0">
        <div className="border-b border-[var(--border)] bg-[var(--ink-soft)] p-6 text-white">
          <div className="flex items-center gap-3">
            <div className="rounded-md bg-white/12 p-2">
              <Search className="size-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Zentrale Suche</h2>
              <p className="mt-1 text-sm text-white/70">
                Personen, Organisationen, Fähigkeiten, Regionen und Programme.
              </p>
            </div>
          </div>
          <label className="relative mt-6 block">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-14 border-white/20 bg-[var(--surface)] pl-12 text-base text-[var(--foreground)]"
              placeholder="Wonach suchst du?"
            />
          </label>
        </div>
        <div className="flex flex-wrap gap-2 p-4">
          {suggested.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setQuery(item)}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold text-[var(--muted-foreground)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              {item}
            </button>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-2">
        <ResultGroup
          title="Personen"
          icon={<UserRound className="size-5" />}
          count={results.memberResults.length}
        >
          {results.memberResults.map((member, index) => (
            <Link
              key={member.id}
              href={`/members/${member.id}`}
              className="flex items-center gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Avatar name={member.name} index={index} className="size-11" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[var(--foreground)]">{member.name}</p>
                <p className="truncate text-sm text-[var(--muted-foreground)]">
                  {member.profession} - {member.origin} - {member.country}
                </p>
              </div>
              <Badge variant="slate">{member.role}</Badge>
            </Link>
          ))}
        </ResultGroup>

        <ResultGroup
          title="Organisationen"
          icon={<Building2 className="size-5" />}
          count={results.organizationResults.length}
        >
          {results.organizationResults.map((organization) => (
            <Link
              key={organization.id}
              href={`/organizations/${organization.id}`}
              className="flex items-center gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex size-11 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
                <Building2 className="size-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[var(--foreground)]">
                  {organization.name}
                </p>
                <p className="truncate text-sm text-[var(--muted-foreground)]">
                  {organization.type} - {organization.regionFocus}
                </p>
              </div>
              <Badge variant="outline">{organization.status}</Badge>
            </Link>
          ))}
        </ResultGroup>
      </div>
    </div>
  );
}

function ResultGroup({
  title,
  icon,
  count,
  children,
}: {
  title: string;
  icon: ReactNode;
  count: number;
  children: ReactNode;
}) {
  return (
    <Card className="p-5 hover:translate-y-0">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-[var(--gold-soft)] p-2 text-[var(--gold-strong)]">
            {icon}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[var(--foreground)]">{title}</h2>
            <p className="text-sm text-[var(--muted-foreground)]">
              {count} relevante Treffer
            </p>
          </div>
        </div>
        <Sparkles className="size-5 text-[var(--primary)]" />
      </div>
      <div className="grid gap-3">{children}</div>
    </Card>
  );
}
