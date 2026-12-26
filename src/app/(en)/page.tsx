import type { Metadata } from "next";
import Link from "next/link";
import FullScreenPanel from "@/components/FullScreenPanel";
import FaqSection, { FaqJsonLd } from "@/components/FaqSection";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const title = "Full Screen Black Screen – Free Online Tool";
const description = "Open a full screen black screen in one click and go fullscreen. Free for sleep, focus, screen cleaning, and dead pixel or backlight bleed tests. Works on any monitor, TV or phone.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ["full screen black screen", "all black screen", "black screen blank", "full page black screen"],
  alternates: {
    canonical: "/",
    languages: { en: "/", de: "/de", es: "/es", "x-default": "/" },
  },
  openGraph: { url: "/", siteName: SITE_NAME, title, description },
  twitter: { card: "summary_large_image", title, description },
};

const app = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Full Screen Black Screen",
  url: SITE_URL,
  description,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const faq = [
  {
    question: "How do I open a black screen on Windows 11 or Windows 10?",
    answer: "Open this website in your browser and click Enter full screen. Press Esc or click anywhere to return. If the display went dark before you opened the tool, check the monitor input and power first.",
  },
  {
    question: "How do I keep a black screen on my laptop while using a monitor?",
    answer: "Choose Extend in your display settings. Move this window to the laptop panel and open full screen there. Keep your working apps on the external monitor. Mirroring would show the same black field on both.",
  },
  {
    question: "Can I blank my second screen while gaming?",
    answer: "Yes. Open the black field on the secondary display before starting the game. If switching focus closes the browser’s full screen view, try the game’s borderless window mode and reopen the black field.",
  },
  {
    question: "Can I download a 1920x1080 landscape image or a 9:16 portrait image?",
    answer: "Open Colors, timer and image downloads. Choose Full HD and 16:9 for a 1920 × 1080 landscape image or 9:16 for a 1080 × 1920 portrait image. Check the dimensions on the download button before saving.",
  },
  {
    question: "Does this black screen website keep my device awake?",
    answer: "Your normal sleep and lock settings still apply. The exit timer returns you to the page after a selected interval. It cannot wake a sleeping device or stop audio in another app.",
  },
  {
    question: "How do I get back if I cannot see the controls?",
    answer: "Click or tap anywhere on the black field, or press Esc. Some phone browsers keep the address bar visible. For a borderless image on those devices, open a saved black picture in your photo viewer and hide its controls.",
  },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app).replace(/</g, "\\u003c") }} />
      <FaqJsonLd items={faq} />
      <SiteHeader active="/" />
      <main id="top" className="flex-1">
        <div className="mx-auto max-w-4xl px-5 pt-7">
          <h1 className="text-center text-[clamp(1.25rem,7vw,3rem)] font-bold tracking-tight text-white">Full Screen Black Screen</h1>
          <FullScreenPanel compact defaultOpen />
        </div>
        <article className="mx-auto max-w-4xl px-5 pb-14 leading-7 text-zinc-300 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:border-t [&_h2]:border-zinc-800 [&_h2]:pt-7 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-white [&_p]:mt-3">
          <h2>Full Black Screen</h2>
          <p>Click the preview to open a full screen black screen in one step. The page controls and mouse pointer disappear, leaving a solid #000000 field. A full black screen is useful when you want the light from a display to fade out while the computer keeps working. Try it during a pause in a presentation or while you listen to a long recording.</p>
          <p>The live view follows the shape of your display. A wide desktop, a laptop panel and a phone held upright can all use the same button. There is no need to look up the resolution first. On a TV connected by HDMI, move the browser window onto the TV before you start.</p>
          <p>To return, tap the screen or press Esc. If you only need a few minutes of darkness, expand the controls below the preview and select an exit timer before starting. The countdown stays hidden so the black field remains clear.</p>

          <h2>All Black Screen</h2>
          <p>An all black screen can turn a bright second monitor into a quiet part of your desk. Imagine editing a photograph on one display with a white document open on the other. Covering the document removes a distracting patch of light without closing the file or disconnecting the monitor. When you need the document again, click the black field and switch back to it.</p>
          <p>For two independent displays, use extended desktop mode. Drag this browser window to the monitor you want to cover, then click the preview. Keep your editor on the main display. If both monitors go dark together, check whether your computer is duplicating the desktop.</p>
          <p>For an audience that needs to see exactly what you see, mirroring can be useful. Open the black field before the event and check the projector from the back of the room. Disable notifications if a popup could interrupt the session. Anyone with access to the keyboard can exit the view, so use the system lock for privacy.</p>

          <h2>Black Screen Blank</h2>
          <p>To keep a black screen blank while music plays, start the track in another tab and return here. Select black and leave the exit timer off. A podcast player can continue running in the background as long as the browser and device allow it. On a phone, listen for a few seconds after switching tabs to check that playback continues.</p>
          <p>If a clock, a message or a progress bar appears, check which app is drawing it. The blank view contains no visible text. A media overlay usually disappears when you stop pressing the volume keys. A notification may stay until you dismiss it.</p>
          <p>For a timed break with no visible numbers, choose an interval in the panel. If you want to see the remaining time from across a room, use the <Link href="/black-screen-clock">black screen clock and timer</Link>. You can also display a short <Link href="/black-screen-with-text">message on black</Link> between sessions.</p>

          <h2>Full Page Black Screen</h2>
          <p>A full page black screen fills the available browser area. When your browser allows native full screen, it also hides the tabs and address bar. Some mobile browsers reserve space for navigation. If an edge remains visible, rotate the device before opening the preview or try a saved image in the phone’s photo viewer.</p>
          <p>The live display and the saved image serve different purposes. For a video editor, download a <Link href="/1080p-black-screen">1080p black screen</Link> and place it between two clips. Extend the still for as many seconds as you need. For a slide deck, match the aspect ratio of the slides so the same image fits every frame.</p>
          <p>Use the <Link href="/full-screen-black-png">black screen image generator</Link> for a custom wallpaper size. For a design that calls for exact color values, the <Link href="/black-background">black background 00000</Link> reference explains the hex and RGB values. Compare <Link href="/shades/jet-black">jet black</Link> if you prefer a slightly lighter shade.</p>

          <h2 id="uses">When to use a black screen</h2>
          <h3>Sleep and background audio</h3>
          <p>Cover bright album artwork at bedtime. Use the audio player’s sleep timer if you also want the music to stop.</p>
          <h3>Focus and gaming</h3>
          <p>Keep a <Link href="/blank-black-screen">blank second display</Link> beside your main workspace while you write, edit or play. Your window layout stays in place.</p>
          <h3>Screen cleaning</h3>
          <p>Look across the dark surface from the side to spot fingerprints. Power down before wiping the panel according to its care instructions. Once it dries, check for remaining dust on a <Link href="/white-screen">white screen</Link>.</p>
          <h3 id="amoled">OLED power saving</h3>
          <p>On an OLED panel, pure black pixels can switch off, reducing display power compared with a bright image. Compare black with dark gray using the <Link href="/black-screen-for-oled">OLED screen tool</Link>.</p>
          <h3 id="screen-colors">Dead pixels and backlight bleed</h3>
          <p>Check for bright spots near the edges with the <Link href="/monitor-test">black screen test</Link>. Use white and the primary colors in the <Link href="/tools/dead-pixel-test">dead pixel test</Link> to find pixels that stay dark. See the <Link href="/black-screen">display troubleshooting guide</Link> for a four-step check and a results table.</p>
        </article>
        <FaqSection items={faq} heading="Black Screen FAQ" />
      </main>
      <SiteFooter />
    </>
  );
}
