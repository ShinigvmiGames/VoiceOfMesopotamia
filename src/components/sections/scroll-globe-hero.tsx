"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe2,
  Handshake,
  LockKeyhole,
  Map,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage, type LanguageCode } from "@/components/language-provider";
import { useTheme } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { brandLogoSrc } from "@/lib/brand";
import { faqs } from "@/lib/data";

const copy: Record<
  LanguageCode,
  {
    login: string;
    register: string;
    eyebrow: string;
    name: string;
    description: string;
  }
> = {
  de: {
    login: "Login",
    register: "Registrieren",
    eyebrow: "Offizielle Plattform",
    name: "Voice of Mesopotamia",
    description:
      "Voice of Mesopotamia ist ein digitales Netzwerk, das die weltweite assyrisch/chaldäisch/aramäische Gemeinschaft durch eine zentrale Plattform vereinen soll. Die Plattform dient als zentrale digitale Infrastruktur, um Kommunikation, Vernetzung und Zusammenarbeit innerhalb der Gemeinschaft zu stärken - unabhängig davon, ob Menschen in der Heimat oder in der Diaspora leben.",
  },
  en: {
    login: "Login",
    register: "Register",
    eyebrow: "Official platform",
    name: "Voice of Mesopotamia",
    description:
      "Voice of Mesopotamia is a digital network designed to unite the global Assyrian/Chaldean/Aramean community through one central platform. The platform serves as central digital infrastructure to strengthen communication, networking and cooperation within the community - whether people live in the homeland or in the diaspora.",
  },
};

const benefits: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: "Vertrauenswürdige Profile",
    description:
      "Herkunft, Wohnort, Sprachen, Fähigkeiten und Zugehörigkeiten werden strukturiert abgebildet - ohne öffentlichen Feed.",
    icon: ShieldCheck,
  },
  {
    title: "Geprüfte Organisationen",
    description:
      "Vereine, Kirchen, NGOs und Parteien erhalten klare Profile mit Ansprechpartnern, Standorten und Kontaktwegen.",
    icon: Building2,
  },
  {
    title: "Gezielte Zusammenarbeit",
    description:
      "Die Suche verbindet Menschen und Organisationen nach Region, Expertise, Rolle und konkretem Bedarf.",
    icon: Handshake,
  },
];

const features: Array<[string, string, LucideIcon]> = [
  [
    "Profilverwaltung",
    "Sichere Registrierung, Sichtbarkeitsoptionen und strukturierte Community-Profile.",
    Users,
  ],
  [
    "Organisationsbereiche",
    "Eigene Profile für Institutionen mit Programmen, Ansprechpartnern und Verifizierung.",
    Building2,
  ],
  [
    "Zentrale Suche",
    "Filter nach Herkunft, Fähigkeiten, Beruf, Rolle, Standort, Interesse und Organisation.",
    Search,
  ],
  [
    "Direkte Kommunikation",
    "Kooperation per direkter Nachricht statt öffentlicher, ablenkender Social-Feeds.",
    MessageSquare,
  ],
  [
    "Community Karte",
    "Datenschutzfreundliche Darstellung von Diaspora, Heimatregionen und Organisationen.",
    Map,
  ],
  [
    "Transparenz Layer",
    "Vorbereitung für Abos, Spenden, Projektberichte und nachvollziehbare Mittelverwendung.",
    LockKeyhole,
  ],
];

export function ScrollGlobeHero() {
  const [progress, setProgress] = useState(0);
  const { language } = useLanguage();
  const { isLight } = useTheme();
  const text = copy[language];

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        setProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const style = useMemo(
    () =>
      ({
        "--globe-spin": `${progress * 34}deg`,
        "--globe-shift": `${-progress * 760}px`,
        "--globe-roll": `${progress * 18}deg`,
      }) as CSSProperties,
    [progress],
  );

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <section
        className={`globe-hero relative min-h-[185vh] overflow-clip transition-colors duration-500 ${
          isLight ? "bg-[#f4ead8] text-[var(--foreground)]" : "bg-[#050610] text-white"
        }`}
        style={style}
      >
        <div className="fixed inset-0 overflow-hidden">
        <div
          className={`star-field absolute inset-0 transition-opacity duration-500 ${
            isLight ? "opacity-18" : "opacity-60"
          }`}
        />
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            isLight
              ? "bg-[radial-gradient(circle_at_48%_38%,rgba(255,255,255,0.52),transparent_34%),linear-gradient(115deg,rgba(251,239,208,0.74),rgba(244,234,216,0.55)_48%,rgba(255,255,255,0.86))]"
              : "bg-[radial-gradient(circle_at_50%_42%,rgba(91,38,119,0.32),transparent_34%),linear-gradient(115deg,rgba(3,5,13,0.42),rgba(3,5,13,0.72)_52%,rgba(3,5,13,0.9))]"
          }`}
        />
        <div
          className={`absolute inset-0 transition-colors duration-500 ${
            isLight ? "bg-white/18" : "bg-black/38"
          }`}
        />

        <div
          className={`globe-shell absolute left-1/2 top-[49%] size-[82vw] max-h-[920px] max-w-[920px] rounded-full opacity-95 transition-shadow duration-500 md:left-auto md:right-[-12vw] md:size-[72vw] ${
            isLight
              ? "shadow-[0_0_120px_rgba(215,168,79,0.25)]"
              : "shadow-[0_0_120px_rgba(91,38,119,0.38)]"
          }`}
        >
          <div
            className={`absolute inset-0 overflow-hidden rounded-full transition-colors duration-500 ${
              isLight
                ? "border border-[rgba(139,100,29,0.26)] bg-[#d9e5df] shadow-[inset_-70px_-35px_90px_rgba(87,64,45,0.36),inset_38px_22px_58px_rgba(255,255,255,0.35)]"
                : "border border-white/18 bg-[#0d1f2b] shadow-[inset_-70px_-35px_90px_rgba(0,0,0,0.72),inset_28px_16px_40px_rgba(255,255,255,0.08)]"
            }`}
          >
            <div
              className={`globe-texture absolute -inset-[3%] transition-opacity duration-500 ${
                isLight ? "opacity-72" : "opacity-95"
              }`}
            />
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                isLight
                  ? "bg-[radial-gradient(circle_at_31%_25%,rgba(255,255,255,0.62),transparent_19%),radial-gradient(circle_at_63%_56%,transparent_0,rgba(255,255,255,0.05)_42%,rgba(71,52,35,0.36)_82%)]"
                  : "bg-[radial-gradient(circle_at_32%_26%,rgba(255,255,255,0.32),transparent_18%),radial-gradient(circle_at_63%_56%,transparent_0,rgba(0,0,0,0.16)_42%,rgba(0,0,0,0.78)_82%)]"
              }`}
            />
            <div
              className={`absolute inset-0 rounded-full ring-1 ring-inset ${
                isLight ? "ring-[rgba(139,100,29,0.28)]" : "ring-white/20"
              }`}
            />
          </div>
          <div
            className={`absolute inset-x-[16%] top-[47%] h-px rotate-[-8deg] ${
              isLight ? "bg-[rgba(139,100,29,0.2)]" : "bg-white/18"
            }`}
          />
          <div
            className={`absolute left-[49%] top-[10%] h-[80%] w-px rotate-[12deg] ${
              isLight ? "bg-[rgba(139,100,29,0.16)]" : "bg-white/14"
            }`}
          />
        </div>

        <header className="fixed inset-x-0 top-0 z-50">
          <div className="container-page flex min-h-24 items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <LanguageSwitcher variant="glass" />
              <ThemeToggle variant="glass" />
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <Button asChild variant="secondary" size="sm">
                <Link href="/login">{text.login}</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/register">{text.register}</Link>
              </Button>
            </div>
          </div>
        </header>

        <main className="container-page relative z-10 flex min-h-screen items-center py-28">
          <div className="max-w-3xl slide-up">
            <div className="mb-8 flex items-center gap-5">
              <div className="flex size-24 items-center justify-center rounded-full bg-white/94 p-3 shadow-[0_24px_70px_rgba(0,0,0,0.28)] ring-1 ring-white/45 md:size-28">
                <Image
                  src={brandLogoSrc}
                  alt="Voice of Mesopotamia Logo"
                  width={112}
                  height={112}
                  unoptimized
                  priority
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="h-px w-24 bg-gradient-to-r from-[var(--gold)] to-transparent" />
            </div>

            <p className="text-sm font-semibold uppercase text-[var(--gold)]">
              {text.eyebrow}
            </p>
            <h1
              className={`mt-4 text-5xl font-semibold leading-[1.03] md:text-7xl ${
                isLight ? "text-[var(--foreground)]" : "text-white"
              }`}
            >
              {text.name}
            </h1>
            <p
              className={`mt-7 max-w-2xl text-lg leading-8 md:text-xl md:leading-9 ${
                isLight ? "text-[var(--ink-soft)]/86" : "text-white/80"
              }`}
            >
              {text.description}
            </p>
          </div>
        </main>
        </div>
      </section>

      <LandingContent />
    </div>
  );
}

function LandingContent() {
  return (
    <main className="relative z-30 bg-[var(--background)] text-[var(--foreground)]">
      <section className="border-y border-[var(--border)] bg-[var(--surface)] py-5">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 text-sm font-semibold text-[var(--muted-foreground)]">
          {["Diaspora", "Heimatregionen", "Vereine", "Kirchen", "NGOs", "Parteien"].map(
            (item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[var(--primary)]" />
                {item}
              </span>
            ),
          )}
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="slide-up">
            <Badge>Mission</Badge>
            <h2 className="mt-5 text-4xl font-semibold text-[var(--foreground)] md:text-5xl">
              Ein sicheres Netzwerk für Zusammenarbeit statt Ablenkung.
            </h2>
          </div>
          <div className="grid gap-4">
            <p className="text-lg leading-8 text-[var(--muted-foreground)]">
              Voice of Mesopotamia schafft eine zentrale digitale Infrastruktur,
              die Diaspora und Heimatregionen verbindet. Die Plattform bündelt
              Menschen, Organisationen und Ressourcen, damit Projekte schneller
              geplant, geprüft und umgesetzt werden können.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="p-6">
                <Sparkles className="mb-4 size-6 text-[var(--gold-strong)]" />
                <CardTitle>Identität stärken</CardTitle>
                <CardDescription className="mt-2">
                  Herkunft, Sprache, Kultur und Engagement werden sichtbar, ohne
                  private Informationen unnötig offenzulegen.
                </CardDescription>
              </Card>
              <Card className="p-6">
                <Globe2 className="mb-4 size-6 text-[var(--primary)]" />
                <CardTitle>Wissen verbinden</CardTitle>
                <CardDescription className="mt-2">
                  Fachleute, Studierende, Freiwillige und Institutionen finden
                  einander anhand konkreter Fähigkeiten und Bedarfe.
                </CardDescription>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-[var(--ink-soft)] text-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <Badge variant="gold">Vision</Badge>
            <h2 className="mt-5 text-4xl font-semibold md:text-5xl">
              Die digitale Heimat einer weltweit verstreuten Gemeinschaft.
            </h2>
          </div>
          <p className="text-lg leading-8 text-white/72">
            Langfristig wird Voice of Mesopotamia zur Grundlage für berufliche
            Vernetzung, gesellschaftliche Selbstorganisation, transparente
            Finanzierung und den koordinierten Wiederaufbau in den Heimatgebieten.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <div className="max-w-3xl">
            <Badge>Vorteile</Badge>
            <h2 className="mt-5 text-4xl font-semibold text-[var(--foreground)]">
              Entwickelt für Vertrauen, Übersicht und echte Wirkung.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={benefit.title} className={`p-6 slide-up delay-${index + 1}`}>
                  <div className="mb-5 flex size-12 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
                    <Icon className="size-6" />
                  </div>
                  <CardTitle>{benefit.title}</CardTitle>
                  <CardDescription className="mt-3">{benefit.description}</CardDescription>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-y bg-[var(--surface)]">
        <div className="container-page">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <Badge variant="gold">Funktionen</Badge>
              <h2 className="mt-5 text-4xl font-semibold text-[var(--foreground)]">
                Alles, was eine professionelle Community Plattform braucht.
              </h2>
            </div>
            <Button asChild variant="secondary">
              <Link href="/search">
                Suche ansehen
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {features.map(([title, description, Icon]) => (
              <Card key={title} className="p-6">
                <div className="mb-5 flex size-11 items-center justify-center rounded-lg bg-[var(--muted)] text-[var(--foreground)]">
                  <Icon className="size-5" />
                </div>
                <CardTitle>{title}</CardTitle>
                <CardDescription className="mt-3">{description}</CardDescription>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <div className="max-w-3xl">
            <Badge>Community Statistiken</Badge>
            <h2 className="mt-5 text-4xl font-semibold text-[var(--foreground)]">
              Eine Plattform, die global gedacht und lokal nutzbar ist.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Mitglieder"
              value="12.480"
              detail="strukturierte Profile mit Herkunft, Skills und Interessen"
              icon={Users}
            />
            <StatCard
              label="Organisationen"
              value="286"
              detail="Vereine, Kirchen, NGOs und Parteien im Netzwerk"
              icon={Building2}
              tone="gold"
            />
            <StatCard
              label="Länder"
              value="34"
              detail="regionale Community-Knoten zwischen Diaspora und Heimat"
              icon={Globe2}
              tone="slate"
            />
            <StatCard
              label="Projektvolumen"
              value="1,8 Mio. €"
              detail="simulierte Zusagen für Bildung, Infrastruktur und Hilfe"
              icon={Handshake}
              tone="rose"
            />
          </div>
        </div>
      </section>

      <section className="section-y bg-[var(--surface)]">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Badge variant="gold">FAQ</Badge>
            <h2 className="mt-5 text-4xl font-semibold text-[var(--foreground)]">
              Häufige Fragen
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--muted-foreground)]">
              Die Plattform ist bewusst als seriöse Infrastruktur konzipiert:
              sicher, strukturiert und zweckorientiert.
            </p>
          </div>
          <div className="grid gap-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm"
                open={index === 0}
              >
                <summary className="cursor-pointer list-none text-base font-semibold text-[var(--foreground)]">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page rounded-lg bg-[var(--ink-soft)] p-8 text-white md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <Badge variant="gold">Kontakt</Badge>
              <h2 className="mt-5 text-4xl font-semibold">
                Bereit für den nächsten Entwicklungsschritt.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/72">
                Die Demo zeigt, wie eine erste Produktversion aussehen kann:
                hochwertig, vertrauenswürdig und mit klaren Erweiterungspfaden
                für App, Webplattform, Admin und Finanzierung.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button asChild size="lg">
                <Link href="/login">Login testen</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/organizations">Organisationen ansehen</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
