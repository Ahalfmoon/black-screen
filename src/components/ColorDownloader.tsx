"use client";

import { useState } from "react";
import { buildSolidPngBlob, downloadBlob } from "@/lib/solid-png";

export type DownloadSize = { id: string; w: number; h: number; label: string };

const COPY = {
  en: {
    title: "Download a solid-colour PNG",
    busy: "…",
    btn: "PNG",
    note: "Generated instantly in your browser · free · no watermark",
  },
  es: {
    title: "Descarga un PNG de color sólido",
    busy: "…",
    btn: "PNG",
    note: "Se genera al instante en tu navegador · gratis · sin marca de agua",
  },
} as const;

/**
 * Compact downloader for a single solid color at preset sizes.
 * Used by shade pages, device-resolution pages and the black-background page.
 */
export default function ColorDownloader({
  hex,
  sizes,
  fileNamePrefix = "solid",
  lang = "en",
}: {
  hex: string;
  sizes: DownloadSize[];
  fileNamePrefix?: string;
  lang?: keyof typeof COPY;
}) {
  const [busyId, setBusyId] = useState<string | null>(null);
  const t = COPY[lang];
  const isLight = hex.toUpperCase() === "#FFFFFF";

  async function download(size: DownloadSize) {
    setBusyId(size.id);
    try {
      const blob = await buildSolidPngBlob(hex, size.w, size.h);
      if (!blob) return;
      downloadBlob(blob, `${fileNamePrefix}-${size.w}x${size.h}.png`);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
        {t.title}
      </p>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {sizes.map((size) => (
          <div
            key={size.id}
            className={`flex items-center justify-between gap-3 rounded-lg border p-3 ${
              isLight ? "border-zinc-200 bg-zinc-50" : "border-zinc-800 bg-black/60"
            }`}
          >
            <span
              className={`font-mono text-xs ${
                isLight ? "text-zinc-700" : "text-zinc-300"
              }`}
            >
              {size.label}
            </span>
            <button
              onClick={() => download(size)}
              disabled={busyId === size.id}
              className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold disabled:opacity-50 ${
                isLight
                  ? "bg-black text-white hover:opacity-90"
                  : "bg-white text-black hover:opacity-90"
              }`}
            >
              {busyId === size.id ? t.busy : t.btn}
            </button>
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-zinc-600">{t.note}</p>
    </div>
  );
}
