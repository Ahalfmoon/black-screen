import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ColorDownloader, {
  type DownloadSize,
} from "@/components/ColorDownloader";
import FaqSection, { FaqJsonLd } from "@/components/FaqSection";
import { SiteFooter, SiteHeader, RelatedTools } from "@/components/SiteChrome";
import type { FaqItem } from "@/lib/faq";
import {
  DEVICE_GROUPS,
  type DeviceGroupId,
  type SizePreset,
} from "@/lib/wallpaper-sizes";

export const dynamicParams = false;

type FlatPreset = SizePreset & { group: DeviceGroupId };

const ALL_PRESETS: FlatPreset[] = DEVICE_GROUPS.flatMap((group) =>
  group.presets.map((preset) => ({ ...preset, group: group.id }))
);

function findPreset(slug: string): FlatPreset | undefined {
  return ALL_PRESETS.find((preset) => preset.id === slug);
}

export function generateStaticParams() {
  return ALL_PRESETS.map((preset) => ({ slug: preset.id }));
}

const GROUP_COPY: Record<
  DeviceGroupId,
  { steps: string[]; body: string; faqOs: string }
> = {
  iphone: {
    body: "iPhone X and later use OLED panels, where a strict #000000 wallpaper switches pixels off completely — saving battery and giving the lock screen a seamless, borderless look. This preset matches the native point resolution of the listed devices, so the image fills the screen without zoom or crop.",
    steps: [
      "Tap the matching PNG button below and confirm “Save to Photos” (if iOS opens the image, long-press it first).",
      "Open Photos → select the image → Share → “Use as Wallpaper”.",
      "Turn off Perspective Zoom, tap Add, and apply it to the Lock Screen, Home Screen, or both.",
    ],
    faqOs: "iPhone",
  },
  android: {
    body: "Most Android flagships use AMOLED panels, making a pure-black wallpaper one of the easiest battery wins available. This preset uses the exact pixel resolution of the listed phone family, so there is no scaling, no blur and no cropping around the punch-hole camera.",
    steps: [
      "Download the matching PNG below into your Gallery or Downloads folder.",
      "Open the image → three-dot menu → “Set as wallpaper” (or Settings → Wallpaper & style).",
      "Choose Home screen, Lock screen, or both, and keep the default no-zoom fit.",
    ],
    faqOs: "Android phone",
  },
  desktop: {
    body: "A flat black desktop background is the fastest way to spot backlight bleed and dead pixels on a new monitor, and it keeps a multi-monitor setup calm in dark rooms. This preset matches the monitor's native resolution for a pixel-perfect, un-stretched image.",
    steps: [
      "Download the PNG matching your monitor's native resolution.",
      "Windows: right-click the file → “Set as desktop background”.",
      "macOS: System Settings → Wallpaper → Add the file, and set the fill mode to “Fill Screen”.",
    ],
    faqOs: "monitor",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const preset = findPreset(slug);
  if (!preset) return {};
  return {
    title: `Black Wallpaper for ${preset.devices} — ${preset.width} × ${preset.height} #000000`,
    description: `Download a pure #000000 black wallpaper at the exact ${preset.width} × ${preset.height} resolution of ${preset.devices}. Free PNG, no watermark, OLED-friendly.`,
    keywords: [
      `black wallpaper ${preset.devices.toLowerCase()}`,
      `${preset.width} × ${preset.height} black wallpaper`,
      "pure black wallpaper",
      "#000000 wallpaper",
      "amoled black wallpaper",
    ],
    alternates: {
      canonical: `/wallpaper/${preset.id}`,
    },
    openGraph: {
      url: `/wallpaper/${preset.id}`,
      title: `Black Wallpaper ${preset.width} × ${preset.height} for ${preset.devices}`,
      description: `Exact-resolution #000000 black wallpaper PNG for ${preset.devices}, free and generated in your browser.`,
    },
  };
}

export default async function DeviceWallpaperPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const preset = findPreset(slug);
  if (!preset) notFound();
  const copy = GROUP_COPY[preset.group];

  const sizes: DownloadSize[] = [
    {
      id: "exact",
      w: preset.width,
      h: preset.height,
      label: `${preset.width} × ${preset.height} · exact fit`,
    },
    { id: "fhd", w: 1920, h: 1080, label: "1920 × 1080 · Full HD" },
    { id: "4k", w: 3840, h: 2160, label: "3840 × 2160 · 4K" },
  ];

  const groupLabel =
    DEVICE_GROUPS.find((group) => group.id === preset.group)?.tabLabel ??
    preset.group;

  const siblingSizes = DEVICE_GROUPS.find(
    (group) => group.id === preset.group
  )!.presets;

  const faqs: FaqItem[] = [
    {
      question: `Is ${preset.width} × ${preset.height} the right size for ${preset.devices}?`,
      answer: `Yes. ${preset.width} × ${preset.height} is the native resolution used by ${preset.devices}. A wallpaper at this size fills the display edge to edge without iOS zoom, Android scaling or monitor stretching.`,
    },
    {
      question: "Is the wallpaper really pure black?",
      answer:
        "Every download is a flat PNG filled with strict #000000 (RGB 0,0,0) — no gradients, textures or compression tint. Verify it with any image editor's eyedropper: every pixel reports the same value.",
    },
    {
      question: `How do I set it on my ${copy.faqOs}?`,
      answer: copy.steps.join(" "),
    },
    {
      question: "Does a black wallpaper save battery?",
      answer:
        "On OLED and AMOLED screens — including modern iPhones and Android flagships — black pixels are powered off, so a #000000 wallpaper measurably reduces display drain. On LCD screens the backlight stays on regardless, so the benefit there is only visual.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faqs} inLanguage="en" />

      <SiteHeader lang="en" />

      <main id="top" className="flex-1">
        <section className="mx-auto max-w-4xl px-5 pb-14 pt-12 sm:pt-16">
          <nav className="text-xs text-zinc-500">
            <Link href="/" className="hover:text-zinc-300">
              Black Wallpaper
            </Link>
            <span className="mx-2">/</span>
            <span className="text-zinc-400">{groupLabel}</span>
          </nav>

          <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Black Wallpaper for {preset.devices}
          </h1>
          <p className="mt-3 font-mono text-sm text-zinc-500">
            {preset.width} × {preset.height} px · strict #000000 · {groupLabel}
          </p>
          <p className="mt-5 max-w-2xl leading-relaxed text-zinc-400">
            {copy.body}
          </p>

          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 sm:p-7">
            <div className="flex h-40 items-center justify-center rounded-xl border border-zinc-800 bg-black sm:h-48">
              <span className="font-mono text-sm text-zinc-700">
                #000000 · {preset.width} × {preset.height}
              </span>
            </div>
            <div className="mt-6">
              <ColorDownloader
                hex="#000000"
                sizes={sizes}
                fileNamePrefix={`black-wallpaper-${preset.id}`}
              />
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-900 bg-zinc-950/40">
          <div className="mx-auto max-w-4xl px-5 py-14">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              How to set it on {preset.devices}
            </h2>
            <ol className="mt-5 space-y-3">
              {copy.steps.map((step, i) => (
                <li key={step.slice(0, 24)} className="flex gap-3 text-sm text-zinc-400">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-700 text-xs font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-zinc-900">
          <div className="mx-auto max-w-4xl px-5 py-12">
            <h2 className="text-lg font-semibold text-white">
              Other {groupLabel.toLowerCase()} resolutions
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {siblingSizes
                .filter((item) => item.id !== preset.id)
                .map((item) => (
                  <Link
                    key={item.id}
                    href={`/wallpaper/${item.id}`}
                    className="rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
                  >
                    {item.devices} · {item.label}
                  </Link>
                ))}
            </div>
          </div>
        </section>

        <FaqSection items={faqs} heading="Device wallpaper FAQ" />

        <RelatedTools lang="en" />
      </main>

      <SiteFooter lang="en" />
    </>
  );
}
