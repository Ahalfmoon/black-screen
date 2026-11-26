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
    "Black Screen 4K — 3840x2160 (and 8K) Pure Black Display & PNG",
  description:
    "A true 4K black screen at 3840x2160 for UHD monitors, TVs and projectors, plus 5K and 8K downloads. Strict #000000, pixel-perfect, free — no upscaling blur or watermark.",
  keywords: [
    "black screen 4k",
    "4k black screen",
    "3840x2160 black screen",
    "8k black screen",
    "black screen for 4k monitor",
    "uhd black background",
  ],
  alternates: { canonical: "/black-screen-4k" },
  openGraph: {
    url: "/black-screen-4k",
    title: "Black Screen 4K — 3840x2160 Pure Black Display & PNG",
    description:
      "Pixel-perfect #000000 at native 4K, 5K and 8K resolutions for UHD monitors, TVs and projectors.",
  },
};

const SIZES: DownloadSize[] = [
  { id: "4k", w: 3840, h: 2160, label: "3840 × 2160 · 4K UHD (most common)" },
  { id: "5k", w: 5120, h: 2880, label: "5120 × 2880 · 5K iMac / ultrawide" },
  { id: "8k", w: 7680, h: 4320, label: "7680 × 4320 · 8K UHD TV" },
  { id: "fhd", w: 1920, h: 1080, label: "1920 × 1080 · Full HD fallback" },
];

const FAQ: FaqItem[] = [
  {
    question: "Why do I need a 4K-specific black screen instead of a 1080p one?",
    answer:
      "A 1920×1080 image shown on a 3840×2160 display is upscaled 4× by the monitor or TV, which can introduce scaling artifacts and uneven pixels during panel tests. A native 3840×2160 black image maps 1:1 to every physical pixel, so dead-pixel checks and backlight-bleed tests are accurate.",
  },
  {
    question: "Is the 4K black image really #000000?",
    answer:
      "Yes. Every PNG from this page is filled with strict RGB 0,0,0 at the chosen resolution — no gradient, no compression tint and no hidden grey. Verify any pixel with an eyedropper tool and it will report #000000.",
  },
  {
    question: "Can I use this on an 8K TV?",
    answer:
      "Yes — pick the 7680×4320 button for a native 8K file. If your TV is 4K, the 3840×2160 file is the correct match; feeding an 8K image to a 4K set works but wastes bandwidth with no quality gain on a solid color.",
  },
  {
    question: "Does a 4K black screen save OLED TV power?",
    answer:
      "On OLED and QD-OLED televisions, black pixels are powered off, so a full-screen #000000 image drives display power consumption close to zero. LED/LCD sets keep their backlight on, where the benefit is purely visual (and ideal for bleed testing).",
  },
  {
    question: "How do I display it full screen without browser bars?",
    answer:
      "Open the downloaded PNG in your browser and press F11 on Windows/Linux or Control+Cmd+F on macOS to enter full-screen mode. On a smart TV, copy the image to USB or cast it from your phone's gallery, then open it in the built-in image viewer.",
  },
];

export default function BlackScreen4kPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        url: `${SITE_URL}/black-screen-4k`,
        inLanguage: "en",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Windows, macOS, Linux, Android TV, tvOS",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description:
          "Native 4K, 5K and 8K pure #000000 black screen PNGs for UHD monitors, TVs and projectors.",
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

      <SiteHeader lang="en" active="/black-screen-4k" />

      <main id="top" className="flex-1">
        <section className="mx-auto max-w-4xl px-5 pb-14 pt-12 sm:pt-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-black ring-1 ring-zinc-600" />
            Native 4K / 5K / 8K · no upscaling
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Black Screen 4K
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400">
            A pixel-perfect pure black display at{" "}
            <strong className="text-zinc-200">3840 × 2160</strong> — and 5K/8K
            options for larger panels. Built for UHD monitors, 4K TVs,
            projectors and home-theater calibration, where a stretched 1080p
            black image would undermine the test.
          </p>

          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-2xl shadow-black/60 sm:p-7">
            <div className="flex h-40 items-center justify-center rounded-xl border border-zinc-800 bg-black sm:h-48">
              <span className="font-mono text-sm text-zinc-700">
                #000000 · up to 7680 × 4320
              </span>
            </div>
            <div className="mt-6">
              <ColorDownloader
                hex="#000000"
                sizes={SIZES}
                fileNamePrefix="black-screen-4k"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-900 bg-zinc-950/40">
          <div className="mx-auto max-w-4xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Why resolution matters for a black test screen
            </h2>
            <p className="mt-4 leading-relaxed text-zinc-400">
              On a solid color it is tempting to think any file size works. It
              does not for testing: when a 1080p image reaches a 4K panel, the
              display&apos;s scaler invents the missing three quarters of the
              pixels, and tiny defects can hide between interpolated cells.
              Native 3840×2160 content addresses every physical pixel directly,
              which is what service centers use when they run panel diagnostics.
            </p>
            <p className="mt-4 leading-relaxed text-zinc-400">
              The same logic applies to projector focus and uniformity checks:
              a native-resolution black field exposes hotspots, dust blobs and
              edge glow without resampling noise. For phone panels use the
              dedicated{" "}
              <Link
                href="/black-screen-for-phone"
                className="text-zinc-200 underline-offset-4 hover:underline"
              >
                black screen for phones
              </Link>{" "}
              page instead.
            </p>

            <h2 className="mt-12 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Typical 4K black screen scenarios
            </h2>
            <ul className="mt-5 space-y-2.5">
              {[
                "Dead-pixel and backlight-bleed inspection on a new 4K monitor within its return window",
                "OLED TV panel conditioning and burn-in rest between viewing sessions",
                "Projector alignment, focus and screen-mask calibration in a home theater",
                "Neutral black backdrop behind 4K video calls streamed from a desktop",
                "Letterbox-free black field for trade-show displays and digital signage",
              ].map((item) => (
                <li
                  key={item.slice(0, 24)}
                  className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                >
                  <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-zinc-500">
              Need the full testing procedure rather than just the file? The{" "}
              <Link
                href="/monitor-test"
                className="text-zinc-300 underline-offset-4 hover:underline"
              >
                monitor test guide
              </Link>{" "}
              walks through black, white and RGB cycles step by step.
            </p>
          </div>
        </section>

        <FaqSection items={FAQ} heading="4K black screen FAQ" />

        <RelatedTools lang="en" />
      </main>

      <SiteFooter lang="en" />
    </>
  );
}
