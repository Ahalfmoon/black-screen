import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "C9kqjKfCnaNaZlnANTkoJ1LWXLNfzoBxq337Gnt0Hk0",
  },
  title: {
    default:
      "Pantalla Negra – Fondo #000000 a Pantalla Completa Gratis",
    template: "%s · PureBlack.screen",
  },
  description:
    "Pantalla negra #000000 a pantalla completa con un clic: para celular, AMOLED, dormir y prueba de píxeles. Sal con Esc. Gratis, online y sin app.",
  keywords: [
    "pantalla negra",
    "pantalla negra para celular",
    "pantalla negra para dormir",
    "pantalla negra amoled",
    "pantalla negra entera",
    "pantalla negra total",
    "fondo negro",
    "wallpaper negro",
  ],
  alternates: {
    canonical: "/es",
    languages: {
      es: "/es",
      en: "/black-screen",
      de: "/de",
      "x-default": "/black-screen",
    },
  },
  openGraph: {
    type: "website",
    url: "/es",
    siteName: SITE_NAME,
    locale: "es_ES",
    title: "Pantalla Negra – Fondo #000000 a Pantalla Completa Gratis",
    description:
      "Activa una pantalla negra completa al instante: ahorra batería AMOLED, ayuda a dormir y detecta píxeles muertos. Sin app ni registro.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function EsRootLayout({ children }: LayoutProps<"/es">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-black text-zinc-200">
        {children}
      </body>
    </html>
  );
}
