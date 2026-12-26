import ScreenTool from "@/components/ScreenTool";
import { SiteHeader, SiteFooter, RelatedTools } from "@/components/SiteChrome";

const title = "Black Screen Flash";
const description = "Trigger one white flash on a black screen after a two-second delay. The screen returns to black automatically.";
const path = "/black-screen-flash";

export const metadata = {
  title, description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-14">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="my-6 text-lg text-zinc-400">{description}</p>
        <p className="mb-4 text-amber-200">Bright light warning. Skip this tool if you are sensitive to flashes. Alert anyone nearby before starting.</p>
        <ScreenTool color="#000000" mode="flash" />
        <h2 className="mb-3 mt-10 text-2xl font-semibold">How the single flash works</h2>
        <p className="leading-relaxed text-zinc-400">After two seconds of black, the screen turns white for about 0.4 seconds and stays black afterward. Click to exit before starting another take. Browser timing can vary, so use this as a visual cue only.</p>
      </main>
      <RelatedTools current={path} />
      <SiteFooter />
    </>
  );
}
