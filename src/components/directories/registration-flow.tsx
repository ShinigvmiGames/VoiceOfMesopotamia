"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, ShieldCheck, UserRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/input";

const steps = [
  "Konto",
  "Herkunft",
  "Expertise",
  "Sichtbarkeit",
  "Prüfung",
];

export function RegistrationFlow() {
  const [step, setStep] = useState(0);

  return (
    <Card className="mx-auto max-w-4xl overflow-hidden hover:translate-y-0">
      <div className="grid md:grid-cols-[290px_1fr]">
        <aside className="bg-[var(--ink-soft)] p-6 text-white">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-lg bg-white/12">
              <UserRound className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Mitglied werden</p>
              <p className="text-xs text-white/60">Strukturiertes Onboarding</p>
            </div>
          </div>

          <div className="mt-8 grid gap-3">
            {steps.map((label, index) => (
              <button
                key={label}
                type="button"
                onClick={() => setStep(index)}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-left transition hover:bg-white/10"
              >
                <span
                  className={`flex size-7 items-center justify-center rounded-full text-xs font-bold ${
                    index <= step
                      ? "bg-[var(--gold)] text-[var(--foreground)]"
                      : "bg-white/10 text-white/60"
                  }`}
                >
                  {index < step ? <Check className="size-4" /> : index + 1}
                </span>
                <span className={index <= step ? "font-semibold" : "text-white/62"}>
                  {label}
                </span>
              </button>
            ))}
          </div>
        </aside>

        <div className="p-6 md:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <Badge variant="gold">Schritt {step + 1} von {steps.length}</Badge>
              <h1 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">
                {getTitle(step)}
              </h1>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--muted)] px-3 py-1.5 text-xs font-semibold text-[var(--muted-foreground)]">
              <ShieldCheck className="size-4 text-[var(--primary)]" />
              Sichtbarkeit wählbar
            </div>
          </div>

          <div className="min-h-[330px]">{renderStep(step)}</div>

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <Button
              variant="secondary"
              onClick={() => setStep((current) => Math.max(0, current - 1))}
              disabled={step === 0}
            >
              <ArrowLeft className="size-4" />
              Zurück
            </Button>
            <Button
              onClick={() => setStep((current) => Math.min(steps.length - 1, current + 1))}
            >
              {step === steps.length - 1 ? "Registrierung vorbereiten" : "Weiter"}
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

function getTitle(step: number) {
  return [
    "Zugangsdaten anlegen",
    "Herkunft und aktueller Standort",
    "Fähigkeiten und Interessen",
    "Datenschutz und Sichtbarkeit",
    "Profilprüfung und nächster Schritt",
  ][step];
}

function renderStep(step: number) {
  if (step === 0) {
    return (
      <div className="grid gap-4">
        <Input placeholder="Vor- und Nachname" defaultValue="Miriam Odisho" />
        <Input placeholder="E-Mail-Adresse" defaultValue="miriam.odisho@example.org" />
        <Input placeholder="Telefon optional" defaultValue="+49 170 220 4100" />
        <Input type="password" placeholder="Passwort" defaultValue="voice-demo" />
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <Select defaultValue="Ninive-Ebene">
          <option>Ninive-Ebene</option>
          <option>Tur Abdin</option>
          <option>Hakkari</option>
          <option>Urmia</option>
          <option>Khabur</option>
        </Select>
        <Input placeholder="Aktueller Wohnort" defaultValue="Augsburg, Deutschland" />
        <Select defaultValue="Diaspora">
          <option>Diaspora</option>
          <option>Heimatregion</option>
          <option>Temporär im Ausland</option>
        </Select>
        <Input placeholder="Gemeinde oder Region optional" defaultValue="Bayern" />
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="grid gap-4">
        <Input placeholder="Beruflicher Hintergrund" defaultValue="Projektmanagerin" />
        <Input
          placeholder="Fähigkeiten"
          defaultValue="Fördermittel, Community Aufbau, Stakeholder Management"
        />
        <Input placeholder="Sprachen" defaultValue="Deutsch, Sureth, Englisch" />
        <Textarea
          placeholder="Interessen oder Spezialisierungen"
          defaultValue="Wiederaufbau, Bildung, Frauenförderung und transparente Projektarbeit."
        />
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="grid gap-4">
        {[
          ["Herkunft sichtbar", "Andere Mitglieder sehen die Herkunftsregion."],
          ["Kontakt nur auf Anfrage", "Direkte Kontaktdaten bleiben geschützt."],
          ["Organisationen sichtbar", "Zugehörigkeiten helfen beim Matching."],
          ["Profil für Suche freigeben", "Expertise erscheint in relevanten Ergebnissen."],
        ].map(([title, description], index) => (
          <label
            key={title}
            className="flex items-start gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <input
              type="checkbox"
              defaultChecked={index !== 1}
              className="mt-1 size-4 accent-[var(--primary)]"
            />
            <span>
              <span className="block font-semibold text-[var(--foreground)]">{title}</span>
              <span className="text-sm leading-6 text-[var(--muted-foreground)]">
                {description}
              </span>
            </span>
          </label>
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--muted)] p-6">
      <div className="flex items-start gap-4">
        <div className="flex size-12 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
          <Check className="size-6" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-[var(--foreground)]">
            Profil bereit für Community-Prüfung
          </h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
            Das Community-Team prüft die Angaben, bestätigt Zugehörigkeiten und
            schaltet das Profil anschließend entsprechend der gewählten Sichtbarkeit frei.
          </p>
        </div>
      </div>
    </div>
  );
}
