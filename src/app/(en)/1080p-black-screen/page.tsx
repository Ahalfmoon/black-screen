import Link from "next/link";
import ColorDownloader from "@/components/ColorDownloader";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

const title = "1080p Black Screen – 1920x1080 Full HD Image";
const description = "Save a 1920x1080 black screen for a landscape video or a 1080x1920 portrait background for a vertical clip. Both Full HD PNGs are pure black.";
export const metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "/1080p-black-screen" },
  openGraph: { title, description, url: "/1080p-black-screen" },
};

const sizes = [
  { id: "landscape", w: 1920, h: 1080, label: "1920 × 1080 · 16:9 landscape" },
  { id: "portrait", w: 1080, h: 1920, label: "1080 × 1920 · 9:16 portrait" },
];

export default function FullHDPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10 leading-7 text-zinc-300">
        <h1 className="text-4xl font-bold text-white">1080p Black Screen</h1>
        <p className="my-5">Choose landscape for a 1920x1080 monitor, widescreen slides or a Full HD video. Choose portrait for vertical clips and phone backgrounds.</p>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
          <ColorDownloader hex="#000000" fileNamePrefix="black-screen" sizes={sizes} />
        </div>
        <h2 className="mb-3 mt-10 text-2xl font-semibold text-white">How to add a black frame to a video</h2>
        <p>Import the PNG into your project and drag it between two clips. Set its duration in the timeline. At 30 frames per second, a two-second pause spans 60 frames. Keep narration on a separate audio track if it should continue through the pause.</p>
        <h2 className="mb-3 mt-10 text-2xl font-semibold text-white">Does my monitor need to be Full HD?</h2>
        <p>No. The file dimensions describe the saved image. For a live view that fits any display, open the <Link className="underline" href="/">full screen black screen</Link>. For a different image size, use the <Link className="underline" href="/full-screen-black-png">custom black PNG generator</Link> or download a <Link className="underline" href="/black-screen-4k">4K black screen</Link>.</p>
      </main>
      <SiteFooter />
    </>
  );
}
