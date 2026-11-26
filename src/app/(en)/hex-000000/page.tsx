import type { Metadata } from "next";
import Link from "next/link";
import ColorDownloader, {
  type DownloadSize,
} from "@/components/ColorDownloader";
import FaqSection, { FaqJsonLd } from "@/components/FaqSection";
import { SiteFooter, SiteHeader, RelatedTools } from "@/components/SiteChrome";
import type { FaqItem } from "@/lib/faq";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Hex 000000 Color — #000000 / 00000 / RGB 0,0,0 Black Reference & PNG",
  description:
    "The complete reference for hex color 000000: #000000, shorthand 000 and 000000, RGB 0,0,0, HSL, CMYK and decimal values, plus free solid black PNG downloads in any resolution.",
  keywords: [
    "000000",
    "00000",
    "#000000",
    "hex 000000",
    "rgb 0 0 0",
    "black hex code",
    "black color code",
  ],
  alternates: { canonical: "/hex-000000" },
  openGraph: {
    url: "/hex-000000",
    title: "Hex 000000 — #000000 Black Color Reference & PNG",
    description:
      "Every notation for pure black: #000000, 000000, 00000, RGB 0,0,0, HSL and CMYK, with free solid-color PNG downloads.",
  },
};

const SIZES: DownloadSize[] = [
  { id: "fhd", w: 1920, h: 1080, label: "1920 × 1080 · Full HD" },
  { id: "4k", w: 3840, h: 2160, label: "3840 × 2160 · 4K UHD" },
  { id: "android", w: 1080, h: 2400, label: "1080 × 2400 · Android" },
  { id: "iphone", w: 1170, h: 2532, label: "1170 × 2532 · iPhone" },
];

const NOTATIONS = [
  { system: "HEX (full)", value: "#000000" },
  { system: "HEX (shorthand)", value: "#000 / written as 00000 in searches" },
  { system: "Six-digit search form", value: "000000" },
  { system: "RGB", value: "rgb(0, 0, 0)" },
  { system: "RGBA (fully opaque)", value: "rgba(0, 0, 0, 1)" },
  { system: "HSL", value: "hsl(0, 0%, 0%)" },
  { system: "HSV / HSB", value: "0°, 0%, 0%" },
  { system: "CMYK (print)", value: "0%, 0%, 0%, 100%" },
  { system: "Decimal", value: "0" },
  { system: "CSS named color", value: "black" },
];

const FAQ: FaqItem[] = [
  {
    question: "What color is hex 000000?",
    answer:
      "Hex 000000 — written #000000 with the hash, or searched as 000000 and 00000 — is pure black. Each pair of digits controls red, green and blue respectively, and all three are at zero (RGB 0,0,0), meaning no light is emitted by any channel.",
  },
  {
    question: "Are 000, 000000 and #000000 the same color?",
    answer:
      "Yes. #000 is the valid three-digit CSS shorthand that expands to #000000; “000000” and “00000” are the same six-digit value typed without the hash in search boxes or design tools. All resolve to RGB 0,0,0 — the deepest black a screen can represent.",
  },
  {
    question: "What is the RGB, HSL and CMYK of #000000?",
    answer:
      "RGB is 0,0,0; HSL is hsl(0, 0%, 0%) — zero saturation and zero lightness; in print, CMYK is 0% cyan, 0% magenta, 0% yellow and 100% key (black). On screen the pixel emits nothing, while on paper the result depends on the ink and stock used.",
  },
  {
    question: "Why does my #000000 look grey on my monitor?",
    answer:
      "Two reasons: either the file is not truly #000000 (many “black” assets use #121212 or similar dark greys), or you have an LCD panel whose backlight stays on even for black pixels. On OLED and AMOLED screens #000000 is genuinely lightless; on LCD it appears as the darkest grey the backlight allows.",
  },
  {
    question: "How do I download a 000000 black image?",
    answer:
      "Use the buttons below: each generates a flat PNG filled entirely with #000000 at Full HD, 4K, Android or iPhone resolution, directly in your browser. For the generator-focused page with design use cases, see the black background #000000 page.",
  },
];

export default function Hex000000Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        url: `${SITE_URL}/hex-000000`,
        inLanguage: "en",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "iOS, Android, Windows, macOS, Linux",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description:
          "Color reference and solid PNG generator for hex 000000 / #000000 pure black, with RGB, HSL and CMYK conversions.",
      },
    ],
  };

  return (
    <>
      <FaqJsonLd items={FAQ} inLanguage="en" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <SiteHeader lang="en" active="/hex-000000" />

      <main id="top" className="flex-1">
        <section className="mx-auto max-w-4xl px-5 pb-14 pt-12 sm:pt-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-black ring-1 ring-zinc-600" />
            Color reference · every notation for pure black
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Hex 000000 — Black Color Code
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Everything about the color searched as{" "}
            <strong className="text-zinc-200">00000</strong>,{" "}
            <strong className="text-zinc-200">000000</strong> and{" "}
            <strong className="text-zinc-200">#000000</strong>: every
            notation designers actually use, what it means on different
            screens, and ready-made solid PNGs in the resolution you need.
          </p>

          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-2xl shadow-black/60 sm:p-7">
            <div className="flex h-44 items-center justify-center rounded-xl border border-zinc-800 bg-black sm:h-56">
              <span className="font-mono text-sm text-zinc-700">
                #000000 · RGB 0,0,0
              </span>
            </div>
            <div className="mt-6">
              <ColorDownloader
                hex="#000000"
                sizes={SIZES}
                fileNamePrefix="hex-000000"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-900 bg-zinc-950/40">
          <div className="mx-auto max-w-4xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              #000000 in every color system
            </h2>
            <div className="mt-6 overflow-hidden rounded-xl border border-zinc-800">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-900/60 text-xs uppercase tracking-wide text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">System</th>
                    <th className="px-4 py-3 font-medium">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900">
                  {NOTATIONS.map((row) => (
                    <tr key={row.system} className="bg-zinc-950/40">
                      <td className="px-4 py-3 text-zinc-400">
                        {row.system}
                      </td>
                      <td className="px-4 py-3 font-mono text-zinc-200">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="mt-12 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How the 000000 code is built
            </h2>
            <p className="mt-4 leading-relaxed text-zinc-400">
              A six-digit hex color splits into three byte pairs:{" "}
              <span className="font-mono text-zinc-200">#RRGGBB</span>. In
              #000000 the red pair is 00, green is 00 and blue is 00 — each
              channel at its minimum value of 0 out of 255. Raise any pair and
              you leave true black: for example #0A0A0A (jet black) and
              #121212 (matte black) are dark greys, not blacks, which is why
              OLED pixel tests only accept the strict zero value.
            </p>
            <p className="mt-4 leading-relaxed text-zinc-400">
              If you need softer dark tones for interfaces, the{" "}
              <Link
                href="/shades/jet-black"
                className="text-zinc-300 underline-offset-4 hover:underline"
              >
                black shades library
              </Link>{" "}
              compares eight alternatives with their hex and RGB values. For
              the plain generator page aimed at design workflows, use{" "}
              <Link
                href="/black-background"
                className="text-zinc-300 underline-offset-4 hover:underline"
              >
                black background #000000
              </Link>
              .
            </p>
          </div>
        </section>

        <FaqSection items={FAQ} heading="Hex 000000 FAQ" />

        <RelatedTools lang="en" />
      </main>

      <SiteFooter lang="en" />
    </>
  );
}
