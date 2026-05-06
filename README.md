# Alt Text Studio

Generate clean alt text from an image, with a couple of practical styles (accessibility-first, ecommerce, blog, or short + punchy).

## Why

Alt text is easy to skip when you’re shipping fast. This makes it a 10‑second step instead of a “later” task.

## What you get

- Drag/drop an image (or pick a file)
- Choose a style + optional context
- Copy the result
- No guessing: if something isn’t clearly visible, the prompt tells the model not to invent details

## Tech

- Next.js (App Router) + TypeScript + Tailwind
- Gemini API (vision)

## Run locally

1) Install

```bash
npm i
```

2) Add env

```bash
cp .env.example .env.local
```

Set `GEMINI_API_KEY`.

3) Start

```bash
npm run dev
```

Open http://localhost:3000

## Notes

This app sends the uploaded image to the Gemini API to generate alt text.
