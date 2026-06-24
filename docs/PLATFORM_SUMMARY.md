# Voice of Mesopotamia - Plattformzusammenfassung

## Produktidee

Voice of Mesopotamia ist als zentrale digitale Infrastruktur fuer die weltweite assyrisch/chaldaeisch/aramaeische Gemeinschaft konzipiert. Die Plattform verbindet Personen, Organisationen, Parteien, Kirchen, NGOs und Institutionen mit einem klaren Fokus auf Vertrauen, Zusammenarbeit und Wiederaufbau.

Die Demo zeigt bewusst keine klassische Social-Media-App. Es gibt keinen oeffentlichen Feed, keine Foto- oder Videoposts und keine algorithmische Ablenkung. Stattdessen stehen strukturierte Profile, gepruefte Organisationen, Suche, Rollen, Sichtbarkeit und direkte Kooperation im Mittelpunkt.

## Was die Demo zeigt

- Offizielle erste Landingpage mit Logo, Plattformname, Plattformbeschreibung, Sprachumschalter und scroll-gesteuerter Erdkugel
- Realistische Login-Seite fuer eine spaetere gesicherte Plattform
- Mehrstufige Registrierung mit Herkunft, Standort, Expertise, Sprachen, Interessen und Sichtbarkeitsoptionen
- Benutzer-Dashboard mit Community-Uebersicht, Kennzahlen, Aufgaben und Schnellzugriffen
- Mitgliederverzeichnis mit Suche und Filtern nach Land, Herkunft und Beruf
- Ausgearbeitetes Benutzerprofil mit Sprachen, Skills, Interessen, Organisationen und Kontaktoptionen
- Organisationsverzeichnis fuer Vereine, Kirchen, NGOs und Parteien
- Organisationsprofil mit Beschreibung, Ansprechpartner, Standort, Mitgliederzahl und Kontaktinformationen
- Zentrale Suchseite mit Mock-Ergebnissen fuer Personen und Organisationen
- Admin Dashboard fuer Nutzerverwaltung, Organisationsfreigaben, Moderation und Community-Statistiken
- CMS Vorschau fuer Landingpage, FAQ und redaktionelle Inhalte

## Mock-Daten

Die Demo enthaelt kuratierte lokale Mock-Daten:

- 50+ Mitgliederprofile
- 20 Organisationen
- Laender aus Europa, Nordamerika, Australien, Nahost und weiteren Diaspora-Regionen
- Herkunftsregionen wie Ninive-Ebene, Tur Abdin, Hakkari, Urmia, Khabur, Qamishli und Alqosh
- Berufe aus Technik, Medizin, Bildung, Recht, Politik, NGO-Arbeit, Kultur und Wirtschaft

## Spaetere Erweiterungen

1. Authentifizierung und Rollen
   - E-Mail/Passwort, OAuth, 2FA
   - Rollen fuer Nutzer, Organisationsadmins, Moderatoren und Superadmins
   - Sichtbarkeitslogik fuer sensible Profildaten

2. Datenbank und Backend
   - PostgreSQL oder vergleichbare relationale Datenbank
   - API-Schicht fuer Profile, Organisationen, Suche, CMS und Admin
   - Audit Logs fuer Freigaben und Moderationsentscheidungen

3. Verifizierung und Sicherheit
   - Organisationsnachweise
   - Moderationsworkflows
   - DSGVO-konforme Datenhaltung
   - Verschluesselte Kommunikation und klare Berechtigungskonzepte

4. Kommunikation
   - 1:1 Nachrichten
   - Organisationsnachrichten an Mitglieder
   - Benachrichtigungen fuer Freigaben, Projektmatches und Kontaktanfragen

5. Finanzierung und Transparenz
   - Monats- oder Jahresabonnement
   - projektgebundene Spenden
   - transparente Projektberichte
   - Mittelverwendungs-Dashboard

6. Community-Karte
   - Datenschutzfreundliche Standortdarstellung
   - Stadt- oder Regionsgenauigkeit statt exakter Adresse
   - Organisationen und Heimatregionen als eigene Layer

7. Mobile Apps
   - iOS und Android App auf Basis der gleichen Produktlogik
   - Push-Benachrichtigungen
   - Mobile Onboarding- und Suchflows

## Technische Basis der Demo

- Next.js
- TypeScript
- Tailwind CSS
- Shadcn-inspirierte lokale UI-Komponenten
- Lucide Icons
- offizielles Logo als lokales Asset
- scroll-gesteuerte Globe-Visualisierung mit lokaler Textur
- Lokale Mock-Daten, keine echte Datenbank

## Empfehlung fuer ein MVP

Ein sinnvolles erstes MVP sollte Registrierung, Login, Profile, Organisationsprofile, Suche, Rollen/Sichtbarkeit und Admin-Freigaben enthalten. Danach koennen Messaging, Finanzierung, Kartenfunktion und Mobile Apps schrittweise folgen.
