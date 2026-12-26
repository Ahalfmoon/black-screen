import Link from "next/link";
import { notFound } from "next/navigation";
import { screenPages } from "@/lib/screen-colors";
import FullScreenPanel from "@/components/FullScreenPanel";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";

export const dynamicParams = false;
export function generateStaticParams() {
  return screenPages.map(([screen]) => ({ screen }));
}

type Props = { params: Promise<{ screen: string }> };
async function resolveScreen({ params }: Props) {
  const { screen } = await params;
  return screenPages.find(([slug]) => slug === screen) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const [slug, name, hex, purpose] = await resolveScreen(props);
  return {
    title: name + " Online | Full Screen " + hex.toUpperCase(),
    description: purpose + ". Open a full " + name.toLowerCase() + " or download a " + hex + " image in PNG, JPG or WebP from HD to 8K.",
    alternates: { canonical: "/" + slug },
  };
}

export default async function Page(props: Props) {
  const [, name, hex, heading, instructions] = await resolveScreen(props);
  return <>
    <SiteHeader />
    <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10">
      <Link href="/black-screen" className="text-sm text-zinc-400">Full Black Screen / All colors</Link>
      <h1 className="mt-4 text-4xl font-bold">{name}</h1>
      <FullScreenPanel initial={hex} />
      <h2 className="mt-10 text-2xl font-semibold">{heading}</h2>
      <p className="mt-4 leading-7 text-zinc-300">{instructions}</p>
      <Link className="mt-6 inline-block underline" href="/tools/dead-pixel-test">Compare RGB fields in the dead pixel test</Link>
    </main>
    <SiteFooter />
  </>;
}
