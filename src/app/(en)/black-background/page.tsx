import type { Metadata } from "next";
import Link from "next/link";
import ColorDownloader, {
  type DownloadSize,
} from "@/components/ColorDownloader";
import FaqSection, { FaqJsonLd } from "@/components/FaqSection";
import { SiteFooter, SiteHeader, RelatedTools } from "@/components/SiteChrome";
import type { FaqItem } from "@/lib/faq";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const title = "Black Background 00000 — Solid #000000 PNG";
const description =
  "Download a black background 00000 PNG for HD, 4K or phone screens. Check the RGB and HSL values for pure black and learn when to use #000 or #000000.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ["black background 00000", "solid black background PNG", "pure black #000000"],
  alternates: { canonical: "/black-background" },
  openGraph: { url: "/black-background", title, description },
};

const SIZES: DownloadSize[] = [
  { id: "fhd", w: 1920, h: 1080, label: "1920 × 1080 · Full HD" },
  { id: "4k", w: 3840, h: 2160, label: "3840 × 2160 · 4K UHD" },
  { id: "android", w: 1080, h: 2400, label: "1080 × 2400 · Android FHD+" },
  { id: "iphone", w: 1170, h: 2532, label: "1170 × 2532 · iPhone" },
];

const USES = [
  {
    title: "Slides & presentations",
    body: "A neutral zero-luminance backdrop makes text and diagrams pop without competing visuals.",
  },
  {
    title: "Product photography & video",
    body: "Drop products or titles onto a flat black plate for clean cutouts, thumbnails and letterboxing.",
  },
  {
    title: "App & web design mockups",
    body: "The reference dark canvas for dark-mode UI, splash screens and loading states.",
  },
  {
    title: "OLED wallpaper",
    body: "Strict #000000 switches OLED pixels off — near-zero display power and no burn-in pressure.",
  },
];

const FAQ: FaqItem[] = [
  {
    question: "How can I check a black background 00000 PNG?",
    answer:
      "Open the downloaded PNG in an image editor and sample the corners and center with the eyedropper. Each sample should read RGB 0, 0, 0.",
  },
  {
    question: "What size should I download?",
    answer:
      "For a monitor or presentation use 1920 × 1080 (Full HD) or 3840 × 2160 (4K). For a phone wallpaper pick 1080 × 2400 for Android or 1170 × 2532 for iPhone; exact resolutions for every iPhone and flagship Android model are available on the device pages linked below.",
  },
  {
    question: "Black background vs black screen — what is the difference?",
    answer:
      "A black background is an image file (PNG) you keep and reuse in designs, slides or as a wallpaper. A black screen is a temporary full-screen view inside the browser, used for pixel tests, OLED saving or sleeping. Both use the same strict #000000 value on this site.",
  },
  {
    question: "Can I use it commercially?",
    answer:
      "Yes. The generated image is a plain solid color with no copyrightable artwork, watermark or attribution requirement. Use it freely in commercial decks, product pages, videos and client work.",
  },
];

export default function BlackBackgroundPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        url: `${SITE_URL}/black-background`,
        inLanguage: "en",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "iOS, Android, Windows, macOS, Linux",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description:
          "Free generator for plain solid black background PNGs in strict #000000 (RGB 0,0,0), in HD, 4K and phone resolutions.",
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

      <SiteHeader lang="en" active="/black-background" />

      <main id="top" className="flex-1">
        <section className="mx-auto max-w-4xl px-5 pb-14 pt-12 sm:pt-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-black ring-1 ring-zinc-600" />
            Solid PNG · HD, 4K and phone sizes
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Black Background 00000 (#000000)
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Looking for “black background 00000”? Download a solid black PNG
            for slides, video or wallpaper. Every pixel is <strong className="text-white">#000000</strong>,
            with no texture, gradient or watermark. For CSS, use #000 or #000000.
          </p>

          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-2xl shadow-black/60 sm:p-7">
            <div className="flex h-40 items-center justify-center rounded-xl border border-zinc-800 bg-black sm:h-48">
              <span className="font-mono text-sm text-zinc-700">
                #000000 · RGB 0,0,0
              </span>
            </div>
            <div className="mt-6">
              <ColorDownloader
                hex="#000000"
                sizes={SIZES}
                fileNamePrefix="black-background"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-5 pb-14">
          <h2 className="text-2xl font-bold text-white">Pure black color values</h2>
          <dl className="my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              ["Hex", "#000000"],
              ["CSS shorthand", "#000"],
              ["RGB", "rgb(0, 0, 0)"],
              ["HSL", "hsl(0, 0%, 0%)"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                <dt className="text-sm text-zinc-400">{label}</dt>
                <dd className="mt-1 font-mono text-lg text-white">{value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="text-lg font-semibold text-white">Why do some searches use five zeros?</h3>
          <p className="mt-3 leading-relaxed text-zinc-400">
            In “black background 00000”, one zero is missing from the six-digit
            hex code. A row of identical digits is easy to miscount. CSS rejects
            <code> #00000</code>. Use <code>#000</code> and the browser doubles
            each digit to form <code>#000000</code>, one pair each for red, green
            and blue. In HSL, lightness is 0%, so changing the hue has no effect.
          </p>
        </section>

        <section className="border-t border-zinc-900 bg-zinc-950/40">
          <div className="mx-auto max-w-4xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              What a plain black background is used for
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
              Need a different black or an exact device size?
            </h2>
            <p className="mt-4 leading-relaxed text-zinc-400">
              #000000 is the only true zero-light black, but designers often
              reach for softer dark tones like charcoal, jet or matte black.
              Browse the{" "}
              <Link
                href="/shades/jet-black"
                className="text-zinc-200 underline-offset-4 hover:underline"
              >
                black shades library
              </Link>{" "}
              for eight downloadable tones, or jump straight to an{" "}
              <Link
                href="/wallpaper/iphone-16-pro-max"
                className="text-zinc-200 underline-offset-4 hover:underline"
              >
                exact iPhone
              </Link>{" "}
              /{" "}
              <Link
                href="/wallpaper/android-qhd"
                className="text-zinc-200 underline-offset-4 hover:underline"
              >
                Android resolution
              </Link>
              . For a temporary full-screen view instead of a file, use the{" "}
              <Link
                href="/black-screen"
                className="text-zinc-200 underline-offset-4 hover:underline"
              >
                black screen tool
              </Link>
              .
            </p>
          </div>
        </section>

        <FaqSection items={FAQ} heading="Black background FAQ" />

        <RelatedTools lang="en" current="/black-background" />
      </main>

      <SiteFooter lang="en" />
    </>
  );
}
