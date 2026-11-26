import type { Metadata } from "next";
import Link from "next/link";
import ScreenTool from "@/components/ScreenTool";
import ColorDownloader, {
  type DownloadSize,
} from "@/components/ColorDownloader";
import FaqSection, { FaqJsonLd } from "@/components/FaqSection";
import { SiteFooter, SiteHeader, RelatedTools } from "@/components/SiteChrome";
import type { FaqItem } from "@/lib/faq";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Monitor Test — Check Dead Pixels, Backlight Bleed & Uniformity Online",
  description:
    "Free online monitor test: full-screen black and white fields to detect dead pixels, stuck pixels, backlight bleed and brightness uniformity on any LCD, OLED or 4K display.",
  keywords: [
    "monitor test",
    "monitor dead pixel test",
    "backlight bleed test",
    "screen uniformity test",
    "lcd test online",
    "oled panel test",
  ],
  alternates: { canonical: "/monitor-test" },
  openGraph: {
    url: "/monitor-test",
    title: "Monitor Test — Dead Pixels, Backlight Bleed & Uniformity",
    description:
      "Full-screen black and white test fields to inspect any monitor or TV for panel defects, no install required.",
  },
};

const SIZES: DownloadSize[] = [
  { id: "fhd", w: 1920, h: 1080, label: "1920 × 1080 · Full HD monitor" },
  { id: "4k", w: 3840, h: 2160, label: "3840 × 2160 · 4K monitor / TV" },
  { id: "qhd", w: 2560, h: 1440, label: "2560 × 1440 · QHD monitor" },
];

const FAQ: FaqItem[] = [
  {
    question: "How do I test my monitor for dead pixels?",
    answer:
      "Dim the room, open the full black field below and scan for glowing dots — those are stuck pixels. Then open the white field and look for permanent dark dots, which indicate dead pixels. Repeat with red, green and blue using the step-by-step color-cycle guide to confirm which subpixels are affected.",
  },
  {
    question: "What is backlight bleed and how do I check it?",
    answer:
      "Backlight bleed is light leaking around the edges of an LCD panel, visible only on a black image in a dark room. Display the full black screen below and inspect the four borders: cloudy patches or bright corners mean bleed. OLED panels should show no bleed at all because their pixels self-emit.",
  },
  {
    question: "How is screen uniformity tested?",
    answer:
      "Uniformity means consistent brightness and color across the whole panel. Open each solid test image full screen and view it from your normal seating distance; obvious brighter or tinted zones — especially corners and the bottom edge where inverters sit — indicate an uneven panel.",
  },
  {
    question: "Should I test before or after unboxing a new monitor?",
    answer:
      "Run the test immediately, ideally within the vendor's return window. Let the panel warm up for 10–15 minutes first, as cold displays temporarily show more clouding. Document any defects with long-exposure photos in a dark room before contacting support.",
  },
  {
    question: "What is a normal number of defective pixels?",
    answer:
      "Manufacturers set different warranty thresholds — many accept returns from 3–5 defective pixels, or a single bright pixel in the central zone. One isolated stuck pixel is common and sometimes loosens over time; clusters or bleed almost always qualify for exchange.",
  },
];

export default function MonitorTestPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        url: `${SITE_URL}/monitor-test`,
        inLanguage: "en",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Windows, macOS, Linux, Android, iOS",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description:
          "Browser-based monitor test with full-screen black and white fields for dead pixels, backlight bleed and panel uniformity.",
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

      <SiteHeader lang="en" active="/monitor-test" />

      <main id="top" className="flex-1">
        <section className="mx-auto max-w-4xl px-5 pb-14 pt-12 sm:pt-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-black ring-1 ring-zinc-600" />
            LCD · OLED · 4K TV · no install
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Monitor Test
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Two full-screen test fields — pure black and pure white — to expose
            dead pixels, stuck pixels, backlight bleed and uniformity problems
            on any monitor, laptop or TV. Runs entirely in the browser, so it
            works the moment a new panel comes out of the box.
          </p>

          <div className="mt-8 space-y-6">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 sm:p-7">
              <h2 className="text-lg font-semibold text-white">
                1 · Black field — stuck pixels &amp; bleed
              </h2>
              <p className="mt-2 text-sm text-zinc-500">
                Open in a dark room and scan for glowing dots and edge glow.
              </p>
              <div className="mt-5">
                <ScreenTool color="#000000" lang="en" />
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 sm:p-7">
              <h2 className="text-lg font-semibold text-white">
                2 · White field — dead pixels &amp; uniformity
              </h2>
              <p className="mt-2 text-sm text-zinc-500">
                Look for permanent dark dots and uneven brightness zones.
              </p>
              <div className="mt-5">
                <ScreenTool color="#FFFFFF" lang="en" />
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-900 bg-zinc-950/40">
          <div className="mx-auto max-w-4xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              The 10-minute panel inspection routine
            </h2>
            <ol className="mt-5 space-y-3">
              {[
                "Let the monitor warm up for 10–15 minutes at your usual brightness.",
                "Clean the screen with a microfiber cloth so dust is not mistaken for dead pixels.",
                "Dim the room and run the black full-screen test: note glowing dots (stuck) and edge glow (bleed).",
                "Run the white test: note dark dots (dead) and cloudy or tinted zones (uniformity).",
                "Mark suspect spots with tape on the bezel, then repeat from your normal viewing distance.",
                "Photograph defects in the dark for warranty claims, and finish within the return window.",
              ].map((step, i) => (
                <li
                  key={step.slice(0, 24)}
                  className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-700 text-xs font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>

            <h2 className="mt-12 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Offline test images
            </h2>
            <p className="mt-4 leading-relaxed text-zinc-400">
              Download the test fields to inspect a screen that has no browser
              access — a smart TV over USB, a factory-fresh laptop or a
              second-hand unit in a meeting room.
            </p>
            <div className="mt-6 rounded-2xl border border-zinc-800 bg-black/60 p-5 sm:p-7">
              <ColorDownloader
                hex="#000000"
                sizes={SIZES}
                fileNamePrefix="monitor-test-black"
              />
            </div>
            <p className="mt-8 text-sm text-zinc-500">
              Need the full red/green/blue color cycle for subpixel diagnosis?
              Use the detailed{" "}
              <Link
                href="/tools/dead-pixel-test"
                className="text-zinc-300 underline-offset-4 hover:underline"
              >
                dead pixel test guide
              </Link>
              . For a native 4K black field on a UHD panel, the{" "}
              <Link
                href="/black-screen-4k"
                className="text-zinc-300 underline-offset-4 hover:underline"
              >
                4K black screen page
              </Link>{" "}
              has 3840×2160 and 8K downloads.
            </p>
          </div>
        </section>

        <FaqSection items={FAQ} heading="Monitor test FAQ" />

        <RelatedTools lang="en" />
      </main>

      <SiteFooter lang="en" />
    </>
  );
}
