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
    "Black Screen for Phone — iPhone & Android Black Wallpaper (Exact Sizes)",
  description:
    "Turn any phone screen fully black: exact-resolution #000000 PNGs for iPhone 16/15/14 and Android AMOLED flagships, plus one-tap full-screen mode. Saves OLED battery, no app.",
  keywords: [
    "black screen for phone",
    "black screen for mobile",
    "phone black screen",
    "black wallpaper for phone",
    "iphone black screen",
    "android black screen amoled",
  ],
  alternates: { canonical: "/black-screen-for-phone" },
  openGraph: {
    url: "/black-screen-for-phone",
    title: "Black Screen for Phone — iPhone & Android Exact Sizes",
    description:
      "Native-resolution pure black PNGs and one-tap full screen for iPhone and Android AMOLED phones.",
  },
};

const SIZES: DownloadSize[] = [
  { id: "iphone-max", w: 1320, h: 2868, label: "1320 × 2868 · iPhone 16/15 Pro Max" },
  { id: "iphone-pro", w: 1179, h: 2556, label: "1179 × 2556 · iPhone 16/15 Pro" },
  { id: "iphone-14", w: 1170, h: 2532, label: "1170 × 2532 · iPhone 14/13 Pro" },
  { id: "android-qhd", w: 1440, h: 3120, label: "1440 × 3120 · Android QHD+ AMOLED" },
  { id: "android-fhd", w: 1080, h: 2400, label: "1080 × 2400 · Android FHD+" },
];

const FAQ: FaqItem[] = [
  {
    question: "How do I make my phone screen completely black?",
    answer:
      "Open this page in your phone's browser and tap the full-screen button on the black screen tool — the display turns to #000000 with no bars or icons. For a permanent result, download the PNG matching your phone model below and set it as the lock/home wallpaper.",
  },
  {
    question: "Which size fits my iPhone or Android phone?",
    answer:
      "The buttons are labeled with the exact device families: 1320×2868 for iPhone 16/15 Pro Max, 1179×2556 for the Pro models, 1170×2532 for iPhone 14/13 Pro, 1440×3120 for QHD+ Android flagships and 1080×2400 for mainstream FHD+ Android phones. More model-by-model sizes are listed on the device wallpaper pages.",
  },
  {
    question: "Does a black phone screen save battery?",
    answer:
      "On iPhones with OLED (iPhone X and later) and virtually all modern Android phones, yes: black pixels are switched off, so a #000000 wallpaper and dark-mode UI measurably extend battery life. LCD panels keep their backlight lit and see no power benefit.",
  },
  {
    question: "Will the black image cover the notch or punch-hole camera?",
    answer:
      "A flat #000000 wallpaper visually disappears around the notch or punch-hole because the surrounding pixels are also black — one of the reasons pure-black wallpapers are popular for hiding cutouts. Using the exact native resolution prevents any zoom or crop around the camera area.",
  },
  {
    question: "Do I need to install an app?",
    answer:
      "No. The full-screen view runs in Safari, Chrome, Edge or Firefox with no install, and the PNG download saves straight to Photos or Gallery. Everything is generated locally on your phone.",
  },
];

export default function BlackScreenForPhonePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        url: `${SITE_URL}/black-screen-for-phone`,
        inLanguage: "en",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "iOS, Android",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description:
          "Full-screen black display and exact-resolution #000000 PNG wallpapers for iPhone and Android AMOLED phones.",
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

      <SiteHeader lang="en" active="/black-screen-for-phone" />

      <main id="top" className="flex-1">
        <section className="mx-auto max-w-4xl px-5 pb-14 pt-12 sm:pt-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-black ring-1 ring-zinc-600" />
            iPhone · Android · no app
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Black Screen for Phone
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400">
            One-tap full-screen black and native-resolution #000000 wallpapers
            for iPhone and Android. Every size below matches a real phone
            panel pixel-for-pixel — no zoom, no crop, no grey upscaling around
            the camera cutout.
          </p>

          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-2xl shadow-black/60 sm:p-7">
            <div className="mx-auto flex h-56 w-32 items-center justify-center rounded-2xl border border-zinc-800 bg-black sm:h-64">
              <span className="font-mono text-xs text-zinc-700">
                #000000
              </span>
            </div>
            <div className="mt-6">
              <ColorDownloader
                hex="#000000"
                sizes={SIZES}
                fileNamePrefix="black-screen-phone"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-900 bg-zinc-950/40">
          <div className="mx-auto max-w-4xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Set it as your phone wallpaper
            </h2>
            <ol className="mt-5 space-y-3">
              {[
                "Download the PNG whose label matches your phone model.",
                "iPhone: open Photos → Share → “Use as Wallpaper” → turn off Perspective Zoom → Add.",
                "Android: open the image in Gallery → three-dot menu → “Set as wallpaper” → keep the default fit.",
                "Apply to the Lock Screen, Home Screen, or both; the black blends seamlessly around the notch.",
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
              Why phone users switch to a pure black screen
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "OLED battery saving",
                  body: "Black pixels power off on AMOLED and iPhone OLED displays — the single biggest battery win available from a wallpaper.",
                },
                {
                  title: "Sleep and nighttime use",
                  body: "Play music or white noise with zero glow on the nightstand; see the dedicated sleep guide for the full setup.",
                },
                {
                  title: "Hide the notch",
                  body: "A flat black field makes punch-holes and Dynamic Island surroundings visually disappear.",
                },
                {
                  title: "Minimalist aesthetics",
                  body: "App icons and widgets pop against #000000, giving the home screen a calm, premium dark-mode look.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-5"
                >
                  <p className="text-sm font-semibold text-white">
                    {card.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm text-zinc-500">
              Looking for the Spanish version? See{" "}
              <Link
                href="/es/pantalla-negra-para-celular"
                className="text-zinc-300 underline-offset-4 hover:underline"
              >
                pantalla negra para celular
              </Link>
              . For every model&apos;s exact dimensions, browse the{" "}
              <Link
                href="/wallpaper/iphone-16-pro-max"
                className="text-zinc-300 underline-offset-4 hover:underline"
              >
                device wallpaper index
              </Link>
              .
            </p>
          </div>
        </section>

        <FaqSection items={FAQ} heading="Phone black screen FAQ" />

        <RelatedTools lang="en" />
      </main>

      <SiteFooter lang="en" />
    </>
  );
}
