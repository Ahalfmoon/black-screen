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
    "Solid White Background #FFFFFF – Free 1920x1080 & 4K Download",
  description:
    "Download a plain solid white background in strict #FFFFFF (RGB 255,255,255): free 1920x1080 and 4K PNGs plus phone sizes, for product photography, slides, passports and design.",
  keywords: [
    "solid white background",
    "white background png",
    "plain white background",
    "pure white background",
    "#ffffff background",
    "white background 1920x1080",
    "white background 4k",
  ],
  alternates: { canonical: "/solid-white-background" },
  openGraph: {
    url: "/solid-white-background",
    title:
      "Solid White Background #FFFFFF – Free 1920x1080 & 4K Download",
    description:
      "Strict RGB 255,255,255 solid white background PNG in HD, 4K and phone resolutions, free and watermark-free.",
  },
};

const SIZES: DownloadSize[] = [
  { id: "fhd", w: 1920, h: 1080, label: "1920 × 1080 · Full HD" },
  { id: "4k", w: 3840, h: 2160, label: "3840 × 2160 · 4K UHD" },
  { id: "android", w: 1080, h: 2400, label: "1080 × 2400 · Android" },
  { id: "iphone", w: 1170, h: 2532, label: "1170 × 2532 · iPhone" },
];

const USES = [
  {
    title: "Product & e-commerce photography",
    body: "The marketplace-standard backdrop for catalog listings; drop products onto a flat #FFFFFF plate for clean cutouts.",
  },
  {
    title: "Passport, ID & document photos",
    body: "Official photo specifications usually require a plain white background — this file is exactly RGB 255,255,255.",
  },
  {
    title: "Slides & pitch decks",
    body: "A neutral bright canvas that keeps diagrams and text legible in brightly lit meeting rooms.",
  },
  {
    title: "Screen brightness & burn-in checks",
    body: "A full white field reveals dead pixels, uniformity issues and image retention on OLED and LCD panels.",
  },
];

const FAQ: FaqItem[] = [
  {
    question: "What is a solid white background?",
    answer:
      "It is an image filled entirely with the color white — hex #FFFFFF, RGB 255,255,255 — with no texture, gradient, shadow or object. Every PNG on this page is a flat, uniform white field generated pixel-by-pixel in your browser.",
  },
  {
    question: "Is this white background really pure #FFFFFF?",
    answer:
      "Yes. The eyedropper in any image editor will report RGB 255,255,255 and hex #FFFFFF anywhere on the downloaded file. There are no hidden off-white tints or JPEG compression artifacts because the PNG is generated as a true solid color.",
  },
  {
    question: "Which size should I download?",
    answer:
      "For slides, video calls and most web use, 1920×1080 Full HD is the default choice. Pick 3840×2160 for 4K screens, print-adjacent design work or marketplace hero images. Phone sizes fit iPhone and Android wallpapers without scaling.",
  },
  {
    question: "Can I use it for passport or ID photos?",
    answer:
      "It satisfies the plain white requirement of most passport and visa specifications, but always check the exact rules of the issuing authority — some require specific dimensions, head ratios or accept only studio-taken photographs rather than edited ones.",
  },
  {
    question: "Solid white vs solid black background — when do I use each?",
    answer:
      "Use white for product shots, documents and brightly lit presentations where objects need high contrast against the backdrop. Use black for OLED battery saving, dark presentations, pixel tests and low-light environments. Both are available on this site with the same strict color values and resolutions.",
  },
];

export default function SolidWhiteBackgroundPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        url: `${SITE_URL}/solid-white-background`,
        inLanguage: "en",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "iOS, Android, Windows, macOS, Linux",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description:
          "Free generator for plain solid white background PNGs in strict #FFFFFF (RGB 255,255,255), in HD, 4K and phone resolutions.",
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

      <SiteHeader lang="en" active="/solid-white-background" />

      <main id="top" className="flex-1">
        <section className="mx-auto max-w-4xl px-5 pb-14 pt-12 sm:pt-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-white ring-1 ring-zinc-600" />
            Strict RGB 255,255,255 · no texture, no watermark
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Solid White Background #FFFFFF
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400">
            A plain, uniform{" "}
            <strong className="text-zinc-200">solid white background</strong>{" "}
            in true #FFFFFF — RGB 255,255,255. Pick 1920×1080 or 4K (plus
            phone sizes) and the PNG is generated instantly in your browser,
            ready for product photos, documents and slides.
          </p>

          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-2xl shadow-black/60 sm:p-7">
            <div className="flex h-40 items-center justify-center rounded-xl border border-zinc-300 bg-white sm:h-48">
              <span className="font-mono text-sm text-zinc-400">
                #FFFFFF · RGB 255,255,255
              </span>
            </div>
            <div className="mt-6">
              <ColorDownloader
                hex="#FFFFFF"
                sizes={SIZES}
                fileNamePrefix="solid-white-background"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-900 bg-zinc-950/40">
          <div className="mx-auto max-w-4xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              What a solid white background is used for
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {USES.map((use) => (
                <div
                  key={use.title}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-5"
                >
                  <p className="text-sm font-semibold text-white">
                    {use.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    {use.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-900">
          <div className="mx-auto max-w-4xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              The white counterpart to the black screen toolkit
            </h2>
            <p className="mt-4 leading-relaxed text-zinc-400">
              White and black are the two reference extremes every display and
              design workflow is built around. For an interactive full-screen
              white field used in brightness and pixel tests, use the{" "}
              <Link
                href="/white-screen"
                className="text-zinc-200 underline-offset-4 hover:underline"
              >
                white screen tool
              </Link>
              ; for the dark equivalent, the{" "}
              <Link
                href="/black-background"
                className="text-zinc-200 underline-offset-4 hover:underline"
              >
                black background #000000 page
              </Link>{" "}
              mirrors this one with the same resolutions.
            </p>
          </div>
        </section>

        <FaqSection items={FAQ} heading="Solid white background FAQ" />

        <RelatedTools lang="en" />
      </main>

      <SiteFooter lang="en" />
    </>
  );
}
