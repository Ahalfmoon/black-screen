import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ColorDownloader, {
  type DownloadSize,
} from "@/components/ColorDownloader";
import FaqSection, { FaqJsonLd } from "@/components/FaqSection";
import { SiteFooter, SiteHeader, RelatedTools } from "@/components/SiteChrome";
import type { FaqItem } from "@/lib/faq";
import { BLACK_SHADES, findShade } from "@/lib/black-shades";

export const dynamicParams = false;

const SIZES: DownloadSize[] = [
  { id: "fhd", w: 1920, h: 1080, label: "1920 × 1080 · Full HD" },
  { id: "4k", w: 3840, h: 2160, label: "3840 × 2160 · 4K UHD" },
  { id: "android", w: 1080, h: 2400, label: "1080 × 2400 · Android" },
  { id: "iphone", w: 1170, h: 2532, label: "1170 × 2532 · iPhone" },
];

export function generateStaticParams() {
  return BLACK_SHADES.map((shade) => ({ slug: shade.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const shade = findShade(slug);
  if (!shade) return {};
  return {
    title: `${shade.name} Color (${shade.hex}) — Solid Background PNG & RGB Guide`,
    description: `${shade.name} ${shade.hex}, RGB ${shade.rgb}: ${shade.tagline}. Download a solid ${shade.hex} background PNG in HD, 4K and phone sizes, plus usage and contrast guidance.`,
    keywords: [
      `${shade.name.toLowerCase()} color`,
      `${shade.hex} background`,
      "black color shades",
      "dark background hex",
      "tonos de negro",
    ],
    alternates: {
      canonical: `/shades/${shade.slug}`,
    },
    openGraph: {
      url: `/shades/${shade.slug}`,
      title: `${shade.name} (${shade.hex}) — Solid Background PNG`,
      description: shade.description,
    },
  };
}

export default async function ShadePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const shade = findShade(slug);
  if (!shade) notFound();

  const index = BLACK_SHADES.findIndex((item) => item.slug === shade.slug);
  const prev = BLACK_SHADES[index - 1];
  const next = BLACK_SHADES[index + 1];

  const faqs: FaqItem[] = [
    {
      question: `What color is ${shade.name}?`,
      answer: `${shade.name} has the hex code ${shade.hex} and the RGB value ${shade.rgb}. It is ${shade.tagline}, sitting in the dark-tone range just above absolute black #000000.`,
    },
    {
      question: `What is the difference between ${shade.name} and pure black?`,
      answer: shade.vsPure,
    },
    {
      question: `Where is ${shade.hex} typically used?`,
      answer: `Designers choose ${shade.name.toLowerCase()} for: ${shade.useCases
        .map((useCase) => useCase.toLowerCase())
        .join("; ")}. For OLED pixel tests or battery saving, strict #000000 remains the correct choice.`,
    },
    {
      question: "Can I download this shade as a PNG?",
      answer:
        "Yes — the download buttons above generate a flat, solid PNG filled entirely with this hex value at Full HD, 4K, Android and iPhone resolutions, directly in your browser. No watermark and no sign-up.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faqs} inLanguage="en" />

      <SiteHeader lang="en" />

      <main id="top" className="flex-1">
        <section className="mx-auto max-w-4xl px-5 pb-14 pt-12 sm:pt-16">
          <nav className="text-xs text-zinc-500">
            <Link href="/black-background" className="hover:text-zinc-300">
              Black Background
            </Link>
            <span className="mx-2">/</span>
            <span className="text-zinc-400">{shade.name}</span>
          </nav>

          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            {shade.name}{" "}
            <span className="font-mono text-2xl text-zinc-500 sm:text-3xl">
              {shade.hex}
            </span>
          </h1>
          <p className="mt-3 text-sm font-medium uppercase tracking-wide text-zinc-500">
            RGB {shade.rgb} · {shade.tagline}
          </p>

          <div
            className="mt-8 h-56 rounded-2xl border border-zinc-800 sm:h-72"
            style={{ backgroundColor: shade.hex }}
            aria-label={`Solid ${shade.name} ${shade.hex} preview`}
          />

          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 sm:p-7">
            <ColorDownloader
              hex={shade.hex}
              sizes={SIZES}
              fileNamePrefix={shade.slug}
            />
          </div>
        </section>

        <section className="border-t border-zinc-900 bg-zinc-950/40">
          <div className="mx-auto max-w-4xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              About {shade.name}
            </h2>
            <p className="mt-4 leading-relaxed text-zinc-400">
              {shade.description}
            </p>

            <h3 className="mt-10 text-lg font-semibold text-white">
              Common uses
            </h3>
            <ul className="mt-4 space-y-2.5">
              {shade.useCases.map((useCase) => (
                <li
                  key={useCase}
                  className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                >
                  <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
                  {useCase}
                </li>
              ))}
            </ul>

            <h3 className="mt-10 text-lg font-semibold text-white">
              {shade.hex} vs pure #000000
            </h3>
            <p className="mt-4 leading-relaxed text-zinc-400">
              {shade.vsPure}{" "}
              <Link
                href="/black-background"
                className="text-zinc-200 underline-offset-4 hover:underline"
              >
                {shade.slug === "jet-black" ? "black background 00000" : "Get strict #000000 here"}
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Shade library navigation */}
        <section className="border-t border-zinc-900">
          <div className="mx-auto max-w-4xl px-5 py-12">
            <h2 className="text-lg font-semibold text-white">
              All black color shades
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {BLACK_SHADES.map((item) => (
                <Link
                  key={item.slug}
                  href={`/shades/${item.slug}`}
                  aria-label={item.name}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                    item.slug === shade.slug
                      ? "border-zinc-500 text-white"
                      : "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white"
                  }`}
                >
                  <span
                    aria-hidden
                    className="h-3.5 w-3.5 rounded-sm ring-1 ring-zinc-700"
                    style={{ backgroundColor: item.hex }}
                  />
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="mt-8 flex justify-between text-sm text-zinc-500">
              {prev ? (
                <Link
                  href={`/shades/${prev.slug}`}
                  className="hover:text-white"
                >
                  ← {prev.name}
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/shades/${next.slug}`}
                  className="hover:text-white"
                >
                  {next.name} →
                </Link>
              ) : (
                <span />
              )}
            </div>
          </div>
        </section>

        <FaqSection items={faqs} heading={`${shade.name} FAQ`} />

        <RelatedTools lang="en" />
      </main>

      <SiteFooter lang="en" />
    </>
  );
}
