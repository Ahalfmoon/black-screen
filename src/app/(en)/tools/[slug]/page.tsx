import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScreenTool from "@/components/ScreenTool";
import FaqSection, { FaqJsonLd } from "@/components/FaqSection";
import { SiteFooter, SiteHeader, RelatedTools } from "@/components/SiteChrome";
import { USE_CASE_PAGES, findUseCase } from "@/lib/use-cases";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return USE_CASE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = findUseCase(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: `/tools/${page.slug}`,
    },
    openGraph: {
      url: `/tools/${page.slug}`,
      title: page.title,
      description: page.description,
    },
  };
}

export default async function UseCasePageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = findUseCase(slug);
  if (!page) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_NAME,
    url: `${SITE_URL}/tools/${page.slug}`,
    inLanguage: "en",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "iOS, Android, Windows, macOS, Linux",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: page.description,
  };

  return (
    <>
      <FaqJsonLd items={page.faqs} inLanguage="en" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <SiteHeader lang="en" />

      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-5 pb-14 pt-12 sm:pt-16">
          <nav className="text-xs text-zinc-500">
            <Link href="/black-screen" className="hover:text-zinc-300">
              Black Screen
            </Link>
            <span className="mx-2">/</span>
            <span className="text-zinc-400">{page.h1}</span>
          </nav>

          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            {page.h1}
          </h1>
          {page.intro.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-4 max-w-2xl leading-relaxed text-zinc-400"
            >
              {paragraph}
            </p>
          ))}

          <div className="mt-8">
            <ScreenTool mode={page.slug === "dead-pixel-test" ? "pixels" : undefined} color="#000000" lang="en" />
          </div>
        </section>

        {page.sections.map((section) => (
          <section
            key={section.h2}
            className="border-t border-zinc-900 bg-zinc-950/40"
          >
            <div className="mx-auto max-w-4xl px-5 py-12">
              <h2 className="text-2xl font-bold tracking-tight text-white">
                {section.h2}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="mt-4 leading-relaxed text-zinc-400"
                >
                  {paragraph}
                </p>
              ))}
              {section.steps && (
                <ol className="mt-5 space-y-3">
                  {section.steps.map((step, i) => (
                    <li
                      key={step.slice(0, 24)}
                      className="flex gap-3 text-sm text-zinc-400"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-700 text-xs font-semibold text-white">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </section>
        ))}

        <FaqSection items={page.faqs} heading="Frequently asked questions" />

        <RelatedTools lang="en" />
      </main>

      <SiteFooter lang="en" />
    </>
  );
}
