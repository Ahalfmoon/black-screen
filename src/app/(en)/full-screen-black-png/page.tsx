import Link from "next/link";
import WallpaperDownloader from "@/components/WallpaperDownloader";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import FaqSection, { FaqJsonLd } from "@/components/FaqSection";
import { FAQ_ITEMS } from "@/lib/faq";

const title = "Full Screen Black PNG – Black Screen Image Download";
const description = "Download a pure black screen image in PNG format. Pick a phone or desktop size or enter custom pixel dimensions for a solid #000000 wallpaper.";
export const metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "/full-screen-black-png" },
  openGraph: { title, description, url: "/full-screen-black-png" },
};

export default function ImagePage() {
  return (
    <>
      <SiteHeader active="/full-screen-black-png" />
      <FaqJsonLd items={FAQ_ITEMS} />
      <main>
        <section className="mx-auto max-w-4xl px-5 py-10">
          <h1 className="text-4xl font-bold text-white">Full Screen Black PNG</h1>
          <p className="my-5 leading-7 text-zinc-300">Choose a black screen image for your device or enter a custom width and height. Each PNG is filled with solid #000000 and generated in your browser.</p>
          <WallpaperDownloader />
          <h2 className="mb-4 mt-10 text-2xl font-bold">Which image size should I choose?</h2>
          <p className="leading-7 text-zinc-300">Use your display’s native pixel dimensions for wallpaper. For a vertical phone layout, enter the smaller dimension first. For a video or slide, match the project canvas. Choose a <Link href="/1080p-black-screen" className="underline">1080p black screen</Link> for Full HD or a <Link href="/black-screen-4k" className="underline">4K image</Link> for UHD.</p>
          <p className="mt-4 leading-7 text-zinc-300">To cover the display without saving a file, open the <Link className="underline" href="/">full screen black screen</Link>.</p>
        </section>
        <FaqSection items={FAQ_ITEMS} heading="Black wallpaper FAQ" />
      </main>
      <SiteFooter />
    </>
  );
}
