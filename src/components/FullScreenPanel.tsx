"use client";
import { flushSync } from "react-dom";

import { useEffect, useRef, useState } from "react";
import { colors } from "@/lib/screen-colors";
import { downloadBlob } from "@/lib/solid-png";

const ratios = ["16:9", "9:16", "1:1", "4:3", "3:2", "21:9"];
const sizes = { HD: 1280, "Full HD": 1920, "QHD": 2560, "4K": 3840, "5K": 5120, "8K": 7680 };
const formats = { PNG: "image/png", JPG: "image/jpeg", WebP: "image/webp" };
const field = "mt-1 block w-full rounded-lg border border-zinc-700 bg-zinc-900 p-2 text-sm text-white";

export default function FullScreenPanel({ initial = "#000000", compact = false, defaultOpen = false }: { initial?: string; compact?: boolean; defaultOpen?: boolean }) {
  const overlay = useRef<HTMLButtonElement>(null);
  const [hex, setHex] = useState(initial);
  const [ratio, setRatio] = useState("16:9");
  const [size, setSize] = useState<keyof typeof sizes>("Full HD");
  const [format, setFormat] = useState<keyof typeof formats>("PNG");
  const [seconds, setSeconds] = useState(0);
  const [full, setFull] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const valid = /^#[0-9a-f]{6}$/i.test(hex);
  const [x, y] = ratio.split(":").map(Number);
  const unit = Math.floor(sizes[size] / Math.max(x, y));
  const width = unit * x;
  const height = unit * y;
  const name = colors.find(([, value]) => value === hex.toLowerCase())?.[0] ?? hex;

  function close() {
    if (document.fullscreenElement === overlay.current && document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    }
    setFull(false);
  }

  useEffect(() => {
    if (!full) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlay.current?.focus({ preventScroll: true });
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (!e.key.startsWith("Arrow")) return;
      e.preventDefault();
      const step = ["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 1;
      setHex(current => {
        const i = colors.findIndex(([, value]) => value === current.toLowerCase());
        return colors[(i + step + colors.length) % colors.length][1];
      });
    }
    function sync() {
      if (!document.fullscreenElement) setFull(false);
    }
    const timer = seconds ? window.setTimeout(close, seconds * 1000) : undefined;
    window.addEventListener("keydown", key);
    document.addEventListener("fullscreenchange", sync);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", key);
      document.removeEventListener("fullscreenchange", sync);
    };
  }, [full, seconds]);

  function open() {
    flushSync(() => setFull(true));
    // Keep a viewport overlay when native fullscreen is unavailable.
    overlay.current?.requestFullscreen?.().catch(() => {});
  }

  async function save() {
    setBusy(true);
    setError("");
    try {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw Error();
      ctx.fillStyle = hex;
      ctx.fillRect(0, 0, width, height);
      const mime = formats[format];
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, mime, 1));
      if (!blob || blob.type !== mime) throw Error();
      const url = downloadBlob(blob, [hex.slice(1), width + "x" + height].join("-") + "." + format.toLowerCase());
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      setError("This device could not export that image. Try PNG or a smaller size.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div id="panel" className="my-5 rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
      <button disabled={!valid} onClick={open} style={{ backgroundColor: valid ? hex : initial }}
        className={"flex w-full cursor-pointer items-center justify-center rounded-xl border border-zinc-700 " + (compact ? "h-[clamp(15rem,48svh,36rem)]" : "h-44 sm:h-56")}>
        <span className="rounded-full bg-white px-6 py-3 font-semibold text-black ring-1 ring-zinc-400">{compact ? "Enter full screen" : "Start fullscreen test"}</span>
      </button>
      <p className="my-3 text-center text-sm text-zinc-400">Click the preview to start · Arrow keys change colors · Click or Esc to exit</p>
      <details open={!compact || defaultOpen}>
        <summary className={compact ? "cursor-pointer text-center text-sm text-zinc-300" : "hidden"}>Colors, timer and image downloads</summary>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {[...colors, ["Dark gray", "#1a1a1a"]].map(([label, value]) => (
          <button key={value} aria-label={label} title={label} aria-pressed={hex.toLowerCase() === value}
            onClick={() => setHex(value)} style={{backgroundColor: value}}
            className="size-7 rounded-full border border-white/30 aria-pressed:ring-2 aria-pressed:ring-white aria-pressed:ring-offset-2 aria-pressed:ring-offset-black" />
        ))}
        <label className="ml-auto text-sm">HEX <input maxLength={7} value={hex} aria-invalid={!valid}
          onChange={e => setHex("#" + e.target.value.replace(/^#/, ""))}
          className="w-24 rounded border border-zinc-700 px-2 py-1 font-mono" /></label>
      </div>
      {!valid && <p role="alert">Enter six hexadecimal digits, for example #1a1a1a.</p>}
      <div className="my-4 grid grid-cols-2 gap-3 text-xs text-zinc-400 sm:grid-cols-4">
        <label>Aspect ratio<select className={field} value={ratio} onChange={e => setRatio(e.target.value)}>
          {ratios.map(r => <option key={r}>{r}</option>)}</select></label>
        <label>Resolution<select className={field} value={size} onChange={e => setSize(e.target.value as keyof typeof sizes)}>
          {Object.keys(sizes).map(r => <option key={r}>{r}</option>)}</select></label>
        <label>Format<select className={field} value={format} onChange={e => setFormat(e.target.value as keyof typeof formats)}>
          {Object.keys(formats).map(f => <option key={f}>{f}</option>)}</select></label>
        <label>Exit timer<select className={field} value={seconds} onChange={e => setSeconds(Number(e.target.value))}>
          <option value={0}>Off</option><option value={10}>10 seconds</option>
          {[1,5,10,15,30,60].map(m => <option key={m} value={m*60}>{m} min</option>)}</select></label>
      </div>
      <button disabled={!valid || busy} onClick={save} className="w-full rounded-lg bg-zinc-800 px-3 py-3 text-sm font-semibold hover:bg-zinc-700 disabled:opacity-50">
        {busy ? "Preparing image…" : "Download " + name + " image · " + width + " × " + height + " " + format}
      </button>
      {error && <p role="alert">{error}</p>}
      </details>
      <button ref={overlay} onClick={close} aria-label="Exit full screen" hidden={!full}
        style={{backgroundColor: hex}} className="fixed inset-0 z-[100] size-full cursor-none outline-none" />
    </div>
  );
}
