import ScreenTool from "@/components/ScreenTool";
import { SiteHeader, SiteFooter, RelatedTools } from "@/components/SiteChrome";

const title = "Black Screen Clock and Countdown Timer";
const description = "Show your local time on a black background or start a black screen with a timer for a meeting, study session or rehearsal.";
const path = "/black-screen-clock";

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
        
        <ScreenTool color="#000000" mode="clock" />
        <h2 className="mb-3 mt-10 text-2xl font-semibold">Clock or countdown?</h2>
        <p className="leading-relaxed text-zinc-400">Show clock uses your device time. For a silent countdown, enter 1 to 180 whole minutes and choose Start timer. The display stops at 00:00. Keep the tab visible and your device awake. Click to cancel.</p>
      </main>
      <RelatedTools current={path} />
      <SiteFooter />
    </>
  );
}
