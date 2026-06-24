# Voice of Mesopotamia - Lokale Proof-of-Concept Demo

Diese Demo ist eine hochwertige lokale Produktvision fuer die Plattform **Voice of Mesopotamia**. Sie basiert auf dem Konzeptpapier und zeigt, wie eine professionelle Webplattform fuer die weltweite assyrisch/chaldaeisch/aramaeische Community aussehen und funktionieren kann.

## Ziel der Demo

Die Demo ist keine Vollimplementierung und enthaelt keine echte Datenbank. Sie soll einem potenziellen Kunden in wenigen Minuten vermitteln:

- moderne, vertrauenswuerdige Plattformoptik
- klare Produktstruktur statt Social-Media-Feed
- realistische Nutzer-, Organisations-, Admin- und CMS-Flows
- glaubwuerdige Mock-Daten fuer Mitglieder und Organisationen
- gute Grundlage fuer MVP, App und Webplattform

## Lokaler Start

```bash
pnpm install
pnpm dev
```

Danach im Browser oeffnen:

```text
http://localhost:3000
```

Produktionscheck:

```bash
pnpm build
pnpm start
```

## Wichtige Seiten

- `/` - offizielle erste Landingpage mit Logo, Plattformname, Beschreibung, Sprachumschalter und scroll-gesteuerter Erdkugel
- `/login` - realistische Login-Seite
- `/register` - mehrstufiger Registrierungsprozess
- `/dashboard` - Benutzer-Dashboard mit Community-Uebersicht, Statistiken und Schnellzugriffen
- `/members` - Mitgliederverzeichnis mit Suche und Filtern
- `/members/member-01` - ausgearbeitetes Benutzerprofil
- `/organizations` - Organisationsverzeichnis mit Suche und Filtern
- `/organizations/org-01` - ausgearbeitetes Organisationsprofil
- `/search` - zentrale Suchseite mit Mock-Ergebnissen
- `/admin` - Admin Dashboard fuer Nutzer, Freigaben, Statistiken und Moderation
- `/cms` - CMS Vorschau fuer Landingpage, FAQ und Inhalte

## Mock-Daten

Die Demo nutzt lokale TypeScript-Daten in `src/lib/data.ts`:

- mindestens 50 Mitglieder
- 20 Organisationen
- verschiedene Laender, Herkunftsregionen, Berufe, Skills, Sprachen und Rollen
- Organisationstypen: Vereine, Kirchen, NGOs und Parteien

## Designrichtung

Die Oberflaeche ist bewusst professionell und ruhig gehalten:

- LinkedIn-/NGO-/Community-Plattform-Anmutung
- keine Facebook-, Instagram- oder TikTok-Optik
- kein oeffentlicher Feed
- dezente Animationen, Hover States und Kartenuebergaenge
- offizielles Logo unter `public/vomlogo.png`
- scroll-gesteuerte Globe-Experience mit lokaler Textur unter `public/earth-texture.png`

## Screenshots

Screenshots werden nach dem lokalen Browser-Check unter `public/screenshots/` abgelegt. Die Datei `docs/PLATFORM_SUMMARY.md` enthaelt eine kurze Plattformzusammenfassung und den spaeteren Erweiterungspfad.
