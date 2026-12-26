import { screenPages } from "@/lib/screen-colors";
import Link from "next/link";

type Lang = "en" | "de" | "es";

const NAV = {
  en: [
    { href: "/", label: "Black Screen" },
    { href: "/full-screen-black-png", label: "Black Screen Image" },
    { href: "/monitor-test", label: "Screen Test" },
    { href: "/white-screen", label: "White Screen" },
  ],
  de: [
    { href: "/de#schwarz", label: "Schwarzer Bildschirm" },
    { href: "/de#weiss", label: "Weißes Bild" },
    { href: "/de#faq", label: "FAQ" },
  ],
  es: [
    { href: "/es", label: "Pantalla Negra" },
    { href: "/es/pantalla-negra-para-celular", label: "Para celular" },
    { href: "/es/pantalla-negra-para-dormir", label: "Para dormir" },
    { href: "/es/pantalla-negra-amoled", label: "AMOLED" },
  ],
} as const;

const ALL_TOOLS = [
  {
    href: "/",
    en: "Black Screen Online",
    de: "BlackScreenHub Startseite",
    es: "Inicio BlackScreenHub",
  },
  {
    href: "/black-screen",
    en: "Black Screen Guide",
    de: "Schwarzer Bildschirm (Vollbild)",
    es: "Pantalla negra en pantalla completa",
  },
  {
    href: "/white-screen",
    en: "White Screen – full brightness",
    de: "Weißes Bild (Vollbild)",
    es: "Pantalla blanca (brillo máximo)",
  },
  {
    href: "/black-background",
    en: "Black Background #000000",
    de: "Schwarzer Hintergrund #000000",
    es: "Fondo negro #000000",
  },
  {
    href: "/solid-white-background",
    en: "Solid White Background #FFFFFF",
    de: "Weißer Hintergrund #FFFFFF",
    es: "Fondo blanco sólido #FFFFFF",
  },
  {
    href: "/hex-000000",
    en: "Hex 000000 Color Reference",
    de: "Farbwert 000000",
    es: "Color hex 000000",
  },
  {
    href: "/black-screen-4k",
    en: "Black Screen 4K / 8K",
    de: "Schwarzer Bildschirm 4K",
    es: "Pantalla negra 4K",
  },
  {
    href: "/black-screen-for-phone",
    en: "Black Screen for Phone",
    de: "Schwarzer Bildschirm Handy",
    es: "Pantalla negra para celular",
  },
  {
    href: "/monitor-test",
    en: "Monitor Test",
    de: "Monitor-Test",
    es: "Test de monitor",
  },
  {
    href: "/video-call-black-background",
    en: "Video Call Black Background",
    de: "Schwarzer Video-Hintergrund",
    es: "Fondo negro para videollamadas",
  },
  { href: "/es", en: "Español – Pantalla Negra", de: "Spanisch", es: "Inicio en español" },
  { href: "/de", en: "Deutsche Version", de: "Deutsch", es: "Versión en alemán" },
];

export function SiteHeader({
  lang = "en",
  active,
}: {
  lang?: Lang;
  active?: string;
}) {
  return (
    <header className="border-b border-zinc-900">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-4">
        <Link href={lang === "de" ? "/de" : "/"} className="flex items-center gap-2.5">
          <span className="inline-block h-4 w-4 rounded-sm border border-zinc-700 bg-black" />
          <span className="text-sm font-semibold tracking-tight text-white">
            BlackScreen<span className="text-zinc-500">Hub</span>
          </span>
        </Link>
        <nav className="flex flex-wrap justify-end gap-x-5 gap-y-1 text-sm text-zinc-400">
          {NAV[lang].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                active === item.href
                  ? "text-white"
                  : "transition-colors hover:text-white"
              }
            >
              {item.label}
            </Link>
          ))}
          {lang === "en" && (
            <>
              <Link href="/es" className="transition-colors hover:text-white">
                ES
              </Link>
              <Link href="/de" className="transition-colors hover:text-white">
                DE
              </Link>
            </>
          )}
          {lang === "de" && (
            <>
              <Link href="/es" className="transition-colors hover:text-white">
                ES
              </Link>
              <Link href="/black-screen" className="transition-colors hover:text-white">
                EN
              </Link>
            </>
          )}
          {lang === "es" && (
            <>
              <Link href="/" className="transition-colors hover:text-white">
                EN
              </Link>
              <Link href="/de" className="transition-colors hover:text-white">
                DE
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter({ lang = "en" }: { lang?: Lang }) {
  return (
    <footer className="border-t border-zinc-900">
      <div className="mx-auto max-w-4xl px-5 py-10">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
          {lang === "de"
            ? "Kostenlose Bildschirm-Tools"
            : lang === "es"
              ? "Herramientas de pantalla gratuitas"
              : "Free screen tools"}
        </p>
        <ul className="mt-4 grid gap-2 text-sm text-zinc-400 sm:grid-cols-2">
          {ALL_TOOLS.map((tool) => (
            <li key={tool.href}>
              <Link href={tool.href} className="transition-colors hover:text-white">
                {tool[lang]}
              </Link>
            </li>
          ))}
        </ul>
        {lang === "en" && (
          <nav aria-label="Screen colors and tools" className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm text-zinc-400">
            {screenPages.map(([slug, name]) => <Link className="hover:text-white" key={slug} href={"/" + slug}>{name}</Link>)}
            <Link href="/black-screen-clock">Timer</Link>
            <Link href="/black-screen#cleaning">Screen cleaning</Link>
            <Link href="/monitor-test">Backlight bleed test</Link>
          </nav>
        )}
        <div className="mt-8">
          <a
            href="https://startupfa.st"
            target="_blank"
            rel="noopener noreferrer"
            title="Powered by Startup Fast"
            className="inline-block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://startupfa.st/images/badges/powered-by-light.svg"
              alt="Powered by Startup Fast"
              width="150"
              height="44"
            />
          </a>
        </div>
        <p className="mt-6 text-xs text-zinc-600">
          © {new Date().getFullYear()} BlackScreenHub · #000000 / #FFFFFF ·{" "}
          {lang === "de"
            ? "Kostenlos, ohne Wasserzeichen, ohne Anmeldung"
            : lang === "es"
              ? "Gratis, sin marcas de agua, sin registro"
              : "Free, no watermark, no sign-up"}
        </p>
      </div>
    </footer>
  );
}

/** Compact "related tools" strip for internal linking. */
export function RelatedTools({
  lang = "en",
  current,
}: {
  lang?: Lang;
  current?: string;
}) {
  const title =
    lang === "de"
      ? "Ähnliche kostenlose Tools"
      : lang === "es"
        ? "Herramientas gratuitas relacionadas"
        : "Related free tools";
  return (
    <section className="border-t border-zinc-900">
      <div className="mx-auto max-w-4xl px-5 py-12">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {ALL_TOOLS.filter((tool) => tool.href !== current).map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
            >
              {tool[lang]}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
