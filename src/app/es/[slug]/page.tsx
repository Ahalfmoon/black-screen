import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScreenTool from "@/components/ScreenTool";
import FaqSection, { FaqJsonLd } from "@/components/FaqSection";
import { SiteFooter, SiteHeader, RelatedTools } from "@/components/SiteChrome";
import { ES_PAGES, findEsPage } from "@/lib/es-content";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return ES_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = findEsPage(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: `/es/${page.slug}`,
    },
    openGraph: {
      url: `/es/${page.slug}`,
      locale: "es_ES",
      title: page.title,
      description: page.description,
    },
  };
}

export default async function EsLongTailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = findEsPage(slug);
  if (!page) notFound();

  const siblings = ES_PAGES.filter((item) => item.slug !== page.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        url: `${SITE_URL}/es/${page.slug}`,
        inLanguage: "es",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "iOS, Android, Windows, macOS, Linux",
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        description: page.description,
      },
    ],
  };

  return (
    <>
      <FaqJsonLd items={page.faqs} inLanguage="es" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <SiteHeader lang="es" />

      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-5 pb-14 pt-12 sm:pt-16">
          <nav className="text-xs text-zinc-500">
            <Link href="/es" className="hover:text-zinc-300">
              Pantalla Negra
            </Link>
            <span className="mx-2">/</span>
            <span className="text-zinc-400">{page.h1}</span>
          </nav>

          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-black ring-1 ring-zinc-600" />
            {page.badge}
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            {page.h1}
          </h1>
          {page.intro.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-4 leading-relaxed text-zinc-400"
            >
              {paragraph}
            </p>
          ))}

          <div className="mt-8">
            <ScreenTool color="#000000" lang="es" />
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

        {/* Sibling keyword pages — internal linking between long-tail pages */}
        <section className="border-t border-zinc-900">
          <div className="mx-auto max-w-4xl px-5 py-12">
            <h2 className="text-lg font-semibold text-white">
              Otras pantallas negras
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {siblings.map((item) => (
                <Link
                  key={item.slug}
                  href={`/es/${item.slug}`}
                  className="rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
                >
                  {item.h1}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <FaqSection items={page.faqs} heading="Preguntas frecuentes" />

        <RelatedTools lang="es" current="/es" />
      </main>

      <SiteFooter lang="es" />
    </>
  );
}
