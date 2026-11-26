import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

type ImageEntry = {
  loc: string;
  caption: string;
};

type PageImages = {
  page: string;
  images: ImageEntry[];
};

const BLACK_TIERS = [
  { file: "black-1920x1080.png", caption: "Pure black #000000 wallpaper 1920x1080 Full HD" },
  { file: "black-3840x2160.png", caption: "Pure black #000000 wallpaper 3840x2160 4K UHD" },
  { file: "black-1080x2340.png", caption: "Pure black #000000 wallpaper 1080x2340 Android AMOLED" },
  { file: "black-1170x2532.png", caption: "Pure black #000000 wallpaper 1170x2532 iPhone OLED" },
];

const WHITE_TIERS = [
  { file: "white-1920x1080.png", caption: "Solid white #FFFFFF background 1920x1080 Full HD" },
  { file: "white-3840x2160.png", caption: "Solid white #FFFFFF background 3840x2160 4K UHD" },
  { file: "white-1080x2340.png", caption: "Solid white #FFFFFF background 1080x2340 Android" },
  { file: "white-1170x2532.png", caption: "Solid white #FFFFFF background 1170x2532 iPhone" },
];

function img(url: string, caption: string) {
  return `    <image:image>
      <image:loc>${url}</image:loc>
      <image:caption><![CDATA[${caption}]]></image:caption>
    </image:image>`;
}

/**
 * Dedicated image sitemap for the four original tool pages.
 * Each page lists one solid-colour PNG per resolution tier.
 * Google image sitemap extension: sitemap-image/1.1.
 */
export function GET() {
  const pages: PageImages[] = [
    {
      page: "/",
      images: BLACK_TIERS.map((tier) => ({
        loc: `${SITE_URL}/images/solid/${tier.file}`,
        caption: tier.caption,
      })),
    },
    {
      page: "/black-screen",
      images: BLACK_TIERS.map((tier) => ({
        loc: `${SITE_URL}/images/solid/${tier.file}`,
        caption: tier.caption.replace("wallpaper", "screen"),
      })),
    },
    {
      page: "/white-screen",
      images: WHITE_TIERS.map((tier) => ({
        loc: `${SITE_URL}/images/solid/${tier.file}`,
        caption: tier.caption,
      })),
    },
    {
      page: "/de",
      images: BLACK_TIERS.map((tier) => ({
        loc: `${SITE_URL}/images/solid/${tier.file}`,
        caption: `Schwarzer Bildschirm #000000 – ${tier.caption.match(/\d+x\d+/)?.[0] ?? ""} PNG`,
      })),
    },
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages
  .map(
    (entry) => `  <url>
    <loc>${SITE_URL}${entry.page}</loc>
${entry.images.map((image) => img(image.loc, image.caption)).join("\n")}
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
