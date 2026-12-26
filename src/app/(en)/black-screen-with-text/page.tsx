import ScreenTool from "@/components/ScreenTool";
import { SiteHeader, SiteFooter, RelatedTools } from "@/components/SiteChrome";

const title = "Black Screen with Text";
const description = "Type a message and display it in white on a full black screen. Make a break slide, a title card or a quiet sign without uploading anything.";
const path = "/black-screen-with-text";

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
        
        <ScreenTool color="#000000" mode="text" />
        <h2 className="mb-3 mt-10 text-2xl font-semibold">How to make a readable title card</h2>
        <p className="leading-relaxed text-zinc-400">Replace the sample text with a short line. Open full screen and check the result from the back of the room. Click to return and edit. Your message stays in this tab.</p>
      </main>
      <RelatedTools current={path} />
      <SiteFooter />
    </>
  );
}
