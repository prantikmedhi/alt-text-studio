# Alt Text Studio — AI alt text generator (Gemini Vision)

Alt Text Studio is a simple **AI alt text generator** for the web. Upload an image, pick a style, and get **clean, human-sounding alt text** you can paste into your site.

If you build websites, write product pages, or care about accessibility, this is the kind of tool you actually use.

## What it does

- Upload an image (drag/drop or file picker)
- Choose a style:
  - **Accessibility-first** (default)
  - **Ecommerce** (product-page friendly)
  - **Blog** (neutral, descriptive)
  - **Short + punchy**
- Optional context ("product page for a blue hoodie")
- One-click copy

## Why it exists

Alt text is easy to skip when you’re moving fast. This makes it quick, consistent, and harder to procrastinate.

It also avoids the most common failure mode: **making stuff up**. The prompt is strict about describing only what’s visible.

## Tech stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Google Gemini API (Vision)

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

## Environment variables

- `GEMINI_API_KEY` (required)
- `GEMINI_MODEL` (optional, default: `gemini-2.0-flash`)

## Notes / limitations

- The app sends the uploaded image to the Gemini API to generate alt text.
- It does not try to identify brands, people, or details that aren’t clearly visible.

## Roadmap (nice-to-have)

- Batch mode (multiple images)
- Save history + compare outputs
- Browser extension

## License

MIT
