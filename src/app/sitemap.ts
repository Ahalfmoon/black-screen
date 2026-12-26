import { screenPages } from "@/lib/screen-colors";
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { BLACK_SHADES } from "@/lib/black-shades";
import { ES_PAGES } from "@/lib/es-content";
import { USE_CASE_PAGES } from "@/lib/use-cases";
import { DEVICE_GROUPS } from "@/lib/wallpaper-sizes";

const previous = "2026-11-26";
const updated = "2026-12-25";
const revised = new Set([
  ...screenPages.map(([slug]) => "/" + slug),
  "/full-screen-black-png", "/1080p-black-screen",
  "/black-background", "/hex-000000", "/shades/jet-black",
  "/monitor-test", "/black-screen-4k", "/black-screen-for-phone",
  "/video-call-black-background", "/tools/dead-pixel-test",
  "/black-screen-clock", "/black-screen-with-text", "/black-screen-flash",
]);

type Entry = MetadataRoute.Sitemap[number];

/** Plain indexable page without translated equivalents: canonical only. */
function page(path: string, priority = 0.7): Entry {
  return {
    url: `${SITE_URL}${path}`,
    lastModified: revised.has(path) ? updated : previous,
    changeFrequency: "monthly",
    priority,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const devicePresets = DEVICE_GROUPS.flatMap((group) =>
    group.presets.map((preset) => `/wallpaper/${preset.id}`)
  );

  return [
    // ---- Language hubs with full hreflang triangles ----
    {
      url: SITE_URL,
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          en: `${SITE_URL}/`,
          de: `${SITE_URL}/de`,
          es: `${SITE_URL}/es`,
          "x-default": `${SITE_URL}/`,
        },
      },
    },
    {
      url: `${SITE_URL}/black-screen`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${SITE_URL}/black-screen`,
          de: `${SITE_URL}/de`,
          es: `${SITE_URL}/es`,
          "x-default": `${SITE_URL}/black-screen`,
        },
      },
    },
    {
      url: `${SITE_URL}/white-screen`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${SITE_URL}/white-screen`,
          de: `${SITE_URL}/de`,
        },
      },
    },
    {
      url: `${SITE_URL}/de`,
      lastModified: previous,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          de: `${SITE_URL}/de`,
          en: `${SITE_URL}/black-screen`,
          es: `${SITE_URL}/es`,
          "x-default": `${SITE_URL}/black-screen`,
        },
      },
    },
    {
      url: `${SITE_URL}/es`,
      lastModified: previous,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          es: `${SITE_URL}/es`,
          en: `${SITE_URL}/black-screen`,
          de: `${SITE_URL}/de`,
          "x-default": `${SITE_URL}/black-screen`,
        },
      },
    },

    // ---- English topical pages (no translated equivalents yet) ----
    ...screenPages.map(([slug]) => page("/" + slug)),
    page("/full-screen-black-png", 0.8),
    page("/1080p-black-screen", 0.8),
    page("/black-screen-clock"),
    page("/black-screen-with-text"),
    page("/black-screen-flash"),
    page("/black-background", 0.85),
    page("/solid-white-background", 0.85),
    page("/hex-000000", 0.8),
    page("/black-screen-4k", 0.75),
    page("/black-screen-for-phone", 0.75),
    page("/monitor-test", 0.75),
    page("/video-call-black-background", 0.7),

    // ---- Black shade pages ----
    ...BLACK_SHADES.map((shade) =>
      page(`/shades/${shade.slug}`, 0.6)
    ),

    // ---- Exact device-resolution wallpaper pages ----
    ...devicePresets.map((path) => page(path, 0.6)),

    // ---- Use-case tool pages ----
    ...USE_CASE_PAGES.map((useCase) =>
      page(`/tools/${useCase.slug}`, 0.7)
    ),

    // ---- Spanish long-tail pages (one keyword per page) ----
    ...ES_PAGES.map((esPage) => page(`/es/${esPage.slug}`, 0.75)),
  ];
}
