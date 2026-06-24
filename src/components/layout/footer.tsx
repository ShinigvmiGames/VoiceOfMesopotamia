import Link from "next/link";

import { Logo } from "@/components/layout/logo";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--ink-soft)] text-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-5">
          <div className="[&_*]:text-white">
            <Logo />
          </div>
          <p className="max-w-md text-sm leading-6 text-white/68">
            Eine professionelle Plattformvision für die weltweite
            assyrisch/chaldäisch/aramäische Community - fokussiert auf Vertrauen,
            Zusammenarbeit und digitale Infrastruktur.
          </p>
        </div>
        <FooterColumn
          title="Plattform"
          links={[
            ["Dashboard", "/dashboard"],
            ["Mitglieder", "/members"],
            ["Organisationen", "/organizations"],
            ["Suche", "/search"],
          ]}
        />
        <FooterColumn
          title="Verwaltung"
          links={[
            ["Admin", "/admin"],
            ["CMS", "/cms"],
            ["Login", "/login"],
            ["Registrierung", "/register"],
          ]}
        />
        <div>
          <h3 className="text-sm font-semibold">Kontakt</h3>
          <p className="mt-4 text-sm leading-6 text-white/68">
            contact@voiceofmesopotamia.org
            <br />
            Global Community Office
            <br />
            Berlin - Erbil - Stockholm
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container-page flex flex-col gap-2 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Voice of Mesopotamia. Alle Rechte vorbehalten.</p>
          <p>Datenschutz, Vertrauen und transparente Zusammenarbeit im Fokus.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<[string, string]>;
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-4 grid gap-3">
        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className="text-sm text-white/68 transition hover:text-white"
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
