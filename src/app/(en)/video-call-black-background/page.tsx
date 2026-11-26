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
    "Video Call Black Background — Zoom, Teams & Meet Virtual Backdrop",
  description:
    "Download a solid black virtual background for Zoom, Microsoft Teams and Google Meet. Clean #000000 1080p/720p PNG that hides the room, looks professional and needs no green screen.",
  keywords: [
    "video call black background",
    "zoom black background",
    "teams virtual background black",
    "google meet black background",
    "black virtual background",
    "professional video backdrop",
  ],
  alternates: { canonical: "/video-call-black-background" },
  openGraph: {
    url: "/video-call-black-background",
    title: "Video Call Black Background — Zoom, Teams & Meet",
    description:
      "Solid #000000 virtual backdrop PNG in 1080p and 720p, ready for Zoom, Teams and Meet without a green screen.",
  },
};

const SIZES: DownloadSize[] = [
  { id: "1080", w: 1920, h: 1080, label: "1920 × 1080 · Full HD (recommended)" },
  { id: "720", w: 1280, h: 720, label: "1280 × 720 · HD (lightweight)" },
  { id: "vertical", w: 1080, h: 1920, label: "1080 × 1920 · mobile portrait calls" },
];

const PLATFORMS = [
  {
    name: "Zoom",
    steps:
      "Settings → Background & Effects → click the “+” → Add Image → select the downloaded PNG. It stays saved for future meetings.",
  },
  {
    name: "Microsoft Teams",
    steps:
      "During a meeting: More (…) → Effects and avatars → Video effects → Background settings → Add new → upload the PNG.",
  },
  {
    name: "Google Meet",
    steps:
      "Join or start a meeting → Apply visual effects (magic wand) → Backgrounds → “+” → upload the image before enabling your camera.",
  },
];

const FAQ: FaqItem[] = [
  {
    question: "Do I need a green screen for a black virtual background?",
    answer:
      "No. Zoom, Teams and Meet all include AI-based background segmentation that works with a plain solid backdrop without any green screen. A flat #000000 image is actually one of the easiest inputs for the algorithm, since there are no patterns to confuse edge detection around your hair and shoulders.",
  },
  {
    question: "Which resolution should I download for video calls?",
    answer:
      "1920×1080 matches the 16:9 camera format of virtually every laptop and webcam, so it fills the frame without stretching. Use 1280×720 on a slow connection or older PC to reduce upload overhead, and the 1080×1920 vertical file for phone calls in portrait orientation.",
  },
  {
    question: "Why use a solid black background on camera?",
    answer:
      "It removes visual clutter and keeps full attention on the speaker, hides a messy or confidential room, reduces the bandwidth the background layer consumes, and gives broadcasts, webinars and interviews a consistent studio look. It also pairs well with low-key lighting setups.",
  },
  {
    question: "My edges look fuzzy against the black backdrop — how do I fix it?",
    answer:
      "Face a light source (window or soft lamp) so the camera can separate you from the dark background, avoid wearing black clothing, and enable the platform's background-blur refinement if available. A slightly higher room brightness dramatically improves segmentation quality.",
  },
  {
    question: "Can I use the same image for recordings and live streams?",
    answer:
      "Yes. The PNG works as a scene background in OBS Studio, Streamlabs and most webinar tools as well: add it as an image source behind your camera layer. Because it is a tiny solid-color file, it adds no noticeable load to streaming encoders.",
  },
];

export default function VideoCallBlackBackgroundPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        url: `${SITE_URL}/video-call-black-background`,
        inLanguage: "en",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Windows, macOS, Linux, iOS, Android",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description:
          "Solid black virtual background PNGs sized for Zoom, Microsoft Teams and Google Meet video calls.",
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

      <SiteHeader lang="en" active="/video-call-black-background" />

      <main id="top" className="flex-1">
        <section className="mx-auto max-w-4xl px-5 pb-14 pt-12 sm:pt-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-black ring-1 ring-zinc-600" />
            Zoom · Teams · Meet · no green screen
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Video Call Black Background
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400">
            A clean, flat #000000 virtual backdrop for your next meeting —
            hides the room, looks deliberate and professional, and uploads in
            seconds. Sized to the exact 16:9 camera format Zoom, Teams and Meet
            expect, with no green screen required.
          </p>

          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-2xl shadow-black/60 sm:p-7">
            <div className="flex aspect-video items-center justify-center rounded-xl border border-zinc-800 bg-black">
              <span className="font-mono text-sm text-zinc-700">
                #000000 · 16:9 camera frame
              </span>
            </div>
            <div className="mt-6">
              <ColorDownloader
                hex="#000000"
                sizes={SIZES}
                fileNamePrefix="video-call-black"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-900 bg-zinc-950/40">
          <div className="mx-auto max-w-4xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Add it in your meeting platform
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {PLATFORMS.map((platform) => (
                <div
                  key={platform.name}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-5"
                >
                  <p className="text-sm font-semibold text-white">
                    {platform.name}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    {platform.steps}
                  </p>
                </div>
              ))}
            </div>

            <h2 className="mt-12 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Why presenters choose solid black
            </h2>
            <ul className="mt-5 space-y-2.5">
              {[
                "Removes bedroom, office or confidential background clutter instantly",
                "Keeps audience focus on the speaker — a standard tactic in webinars and interviews",
                "Tiny file size means no extra upload load on slow connections",
                "Matches low-key lighting and studio-style branding for recorded content",
                "Easiest possible input for AI background segmentation, so edges stay clean",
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
              Prefer the bright alternative? Pair it with a{" "}
              <Link
                href="/solid-white-background"
                className="text-zinc-300 underline-offset-4 hover:underline"
              >
                solid white background
              </Link>{" "}
              for product demos and high-key lighting, or grab a reusable{" "}
              <Link
                href="/black-background"
                className="text-zinc-300 underline-offset-4 hover:underline"
              >
                black background PNG
              </Link>{" "}
              for slides and design work.
            </p>
          </div>
        </section>

        <FaqSection items={FAQ} heading="Video call background FAQ" />

        <RelatedTools lang="en" />
      </main>

      <SiteFooter lang="en" />
    </>
  );
}
