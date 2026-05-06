"use client";

import { useMemo, useState } from "react";

type Tone = "accessibility" | "ecommerce" | "blog" | "punchy";

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function AltTextStudio() {
  const [file, setFile] = useState<File | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string>("");
  const [context, setContext] = useState<string>("");
  const [tone, setTone] = useState<Tone>("accessibility");
  const [maxLength, setMaxLength] = useState<number>(120);
  const [alt, setAlt] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const canGenerate = useMemo(() => Boolean(imageDataUrl) && !loading, [imageDataUrl, loading]);

  async function onPick(f: File | null) {
    setError("");
    setAlt("");
    setFile(f);
    if (!f) {
      setImageDataUrl("");
      return;
    }
    const url = await readFileAsDataUrl(f);
    setImageDataUrl(url);
  }

  async function generate() {
    setLoading(true);
    setError("");
    setAlt("");
    try {
      const res = await fetch("/api/alt", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ imageDataUrl, context, tone, maxLength }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Request failed");
      setAlt(String(data?.alt || ""));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function copy() {
    await navigator.clipboard.writeText(alt);
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Alt Text Studio</h1>
        <p className="text-sm text-neutral-600">
          Drop an image, pick a style, and grab clean alt text.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border bg-white p-4">
          <label className="text-sm font-medium">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => onPick(e.target.files?.[0] ?? null)}
          />
          {imageDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageDataUrl}
              alt="Preview"
              className="max-h-64 w-full rounded-lg border object-contain"
            />
          ) : (
            <div className="flex h-64 items-center justify-center rounded-lg border bg-neutral-50 text-sm text-neutral-500">
              No image yet
            </div>
          )}
          <p className="text-xs text-neutral-500">
            Nothing leaves your browser except the image you submit to generate alt text.
          </p>
        </div>

        <div className="space-y-3 rounded-xl border bg-white p-4">
          <div className="grid gap-3">
            <label className="text-sm font-medium">Tone</label>
            <select
              className="rounded-md border px-3 py-2 text-sm"
              value={tone}
              onChange={(e) => setTone(e.target.value as Tone)}
            >
              <option value="accessibility">Accessibility-first</option>
              <option value="ecommerce">Ecommerce</option>
              <option value="blog">Blog</option>
              <option value="punchy">Short + punchy</option>
            </select>

            <label className="text-sm font-medium">Context (optional)</label>
            <input
              className="rounded-md border px-3 py-2 text-sm"
              placeholder='e.g. "Product page for a blue hoodie"'
              value={context}
              onChange={(e) => setContext(e.target.value)}
            />

            <label className="text-sm font-medium">Max length: {maxLength} chars</label>
            <input
              type="range"
              min={40}
              max={240}
              value={maxLength}
              onChange={(e) => setMaxLength(Number(e.target.value))}
            />
          </div>

          <button
            className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
            onClick={generate}
            disabled={!canGenerate}
          >
            {loading ? "Generating…" : "Generate alt text"}
          </button>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <div className="space-y-2">
            <label className="text-sm font-medium">Result</label>
            <textarea
              className="min-h-28 w-full rounded-md border p-3 text-sm"
              placeholder="Your alt text will show up here…"
              value={alt}
              readOnly
            />
            <div className="flex gap-2">
              <button
                className="rounded-md border px-3 py-2 text-sm disabled:opacity-50"
                onClick={copy}
                disabled={!alt}
              >
                Copy
              </button>
              <button
                className="rounded-md border px-3 py-2 text-sm disabled:opacity-50"
                onClick={() => {
                  setAlt("");
                  setError("");
                }}
                disabled={!alt && !error}
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-4 text-xs text-neutral-600">
        <p className="font-medium">Tip</p>
        <p>
          Good alt text describes what’s actually in the image. If you’re not sure about something,
          don’t guess.
        </p>
      </div>
    </div>
  );
}

