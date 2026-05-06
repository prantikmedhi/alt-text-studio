# Alt Text Studio

A tiny web app that turns an image into clean, human-sounding alt text.

## What it does

- Upload an image
- Pick a style (accessibility-first, ecommerce, blog, or short + punchy)
- Copy the alt text

## Run locally

1) Install

```bash
npm i
```

2) Env

```bash
cp .env.example .env.local
```

Add `OPENAI_API_KEY`.

3) Start

```bash
npm run dev
```

Open http://localhost:3000

## Notes

- The app sends the uploaded image to the model provider to generate alt text.
- It avoids guessing. If something isn’t clearly visible, it won’t invent it.
