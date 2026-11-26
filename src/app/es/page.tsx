import Link from "next/link";
import ScreenTool from "@/components/ScreenTool";
import FaqSection, { FaqJsonLd } from "@/components/FaqSection";
import { SiteFooter, SiteHeader, RelatedTools } from "@/components/SiteChrome";
import type { FaqItem } from "@/lib/faq";
import { ES_PAGES } from "@/lib/es-content";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const USOS = [
  {
    title: "Prueba de píxeles muertos",
    body: "El negro #000000 a pantalla completa revela píxeles atascados, muertos y fugas de luz en un cuarto oscuro.",
  },
  {
    title: "Ahorrar batería en AMOLED",
    body: "Los píxeles negros se apagan en OLED y AMOLED: el consumo del display cae casi a cero.",
  },
  {
    title: "Pantalla para dormir",
    body: "Cero luz y cero azul en la mesita: ideal para reproducir audio o relajarte sin estímulo visual.",
  },
  {
    title: "Calibrar proyector y monitor",
    body: "Ajusta enfoque, uniformidad y contraste en clases, presentaciones o un cine en casa.",
  },
  {
    title: "Presentaciones y videollamadas",
    body: "Un fondo neutro que oculta el escritorio y elimina distracciones durante tus reuniones.",
  },
  {
    title: "Fondo minimalista para el celular",
    body: "Los iconos resaltan sobre el negro puro, con un aspecto limpio y premium en modo oscuro.",
  },
];

const FAQ: FaqItem[] = [
  {
    question: "¿Cómo activo la pantalla negra?",
    answer:
      "Toca el botón «Abrir pantalla completa» en el recuadro superior. La pantalla se volverá completamente negra (#000000) hasta que toques cualquier zona o pulses Esc. No necesitas instalar nada: funciona en el navegador del celular, la tablet o el ordenador.",
  },
  {
    question: "¿Cómo salgo de la pantalla negra?",
    answer:
      "Pulsa la tecla Esc en un teclado, o haz clic / toca en cualquier punto de la superficie negra. En celular también puedes deslizar para cambiar de app. La herramienta no cambia ninguna configuración de tu dispositivo.",
  },
  {
    question: "¿La pantalla negra ahorra batería?",
    answer:
      "En pantallas OLED y AMOLED, sí: los píxeles son autoemisivos y con #000000 se apagan por completo, con un consumo casi nulo. En pantallas LCD la retroiluminación permanece encendida, así que allí el beneficio es visual, no de batería.",
  },
  {
    question: "¿Puedo usarla para dormir?",
    answer:
      "Sí, es uno de sus usos más habituales: al no emitir luz ni azul, no interfiere con la producción de melatonina. Abre la pantalla completa antes de acostarte, baja el brillo al mínimo y deja el audio reproduciendo con el display en negro.",
  },
  {
    question: "¿Sirve para detectar píxeles muertos?",
    answer:
      "Sí. En una habitación a oscuras, muestra el negro completo y busca puntos que brillen o zonas con fugas de luz en los bordes. Repite la prueba después con blanco, rojo, verde y azul para distinguir píxeles muertos de píxeles atascados.",
  },
  {
    question: "¿Necesito descargar un archivo o una app?",
    answer:
      "No para la pantalla completa: se genera al instante en tu navegador. La descarga de PNG es opcional, por si quieres usar el negro como wallpaper fijo o necesitas el archivo para una presentación o un test sin conexión.",
  },
];

export default function EsHomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        url: `${SITE_URL}/es`,
        inLanguage: "es",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "iOS, Android, Windows, macOS, Linux",
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        description:
          "Herramienta online gratuita para mostrar una pantalla negra #000000 a pantalla completa: prueba de píxeles, ahorro AMOLED, ayuda para dormir y calibración.",
      },
    ],
  };

  return (
    <>
      <FaqJsonLd items={FAQ} inLanguage="es" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <SiteHeader lang="es" active="/es" />

      <main id="top" className="flex-1">
        {/* Hero — fullscreen first, download secondary */}
        <section className="mx-auto max-w-4xl px-5 pb-16 pt-14 sm:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-black ring-1 ring-zinc-600" />
            Negro #000000 · un clic · salida con Esc
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Pantalla Negra
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Convierte cualquier pantalla en negro completo con un toque. Sin
            barras, sin iconos, sin app: toca el botón para el modo pantalla
            completa y sal con <strong className="text-zinc-200">Esc</strong> o
            tocando la pantalla. La descarga del wallpaper queda como opción
            secundaria, por si quieres el fondo fijo.
          </p>

          <div className="mt-8">
            <ScreenTool color="#000000" lang="es" />
          </div>
        </section>

        {/* Long-tail keyword cluster — one page per keyword */}
        <section className="border-t border-zinc-900 bg-zinc-950/40">
          <div className="mx-auto max-w-4xl scroll-mt-20 px-5 py-16">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Soluciones para cada búsqueda
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Una página dedicada por palabra clave, con instrucciones y
              preguntas frecuentes específicas.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ES_PAGES.map((page) => (
                <Link
                  key={page.slug}
                  href={`/es/${page.slug}`}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-5 transition-colors hover:border-zinc-600"
                >
                  <p className="text-sm font-semibold text-white">
                    {page.h1}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    {page.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Uses */}
        <section className="border-t border-zinc-900">
          <div className="mx-auto max-w-4xl scroll-mt-20 px-5 py-16">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Para qué sirve una pantalla negra
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {USOS.map((uso) => (
                <div
                  key={uso.title}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4"
                >
                  <p className="text-sm font-semibold text-white">
                    {uso.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    {uso.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqSection items={FAQ} heading="Preguntas frecuentes" />

        <RelatedTools lang="es" current="/es" />
      </main>

      <SiteFooter lang="es" />
    </>
  );
}
