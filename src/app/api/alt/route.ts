import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";

export const runtime = "nodejs";

const RequestSchema = z.object({
  imageDataUrl: z.string().min(10),
  context: z.string().optional(),
  tone: z
    .enum(["accessibility", "ecommerce", "blog", "punchy"])
    .optional()
    .default("accessibility"),
  maxLength: z.number().int().min(40).max(240).optional().default(120),
});

function toneInstruction(tone: string) {
  switch (tone) {
    case "ecommerce":
      return "Write helpful product-page alt text. Mention key visible details (color, material, shape) without guessing brand or specs.";
    case "blog":
      return "Write neutral alt text for a blog post. Prefer clarity over marketing.";
    case "punchy":
      return "Write short, punchy alt text that still describes the image clearly.";
    default:
      return "Write accessibility-first alt text. Be specific, concise, and avoid speculation.";
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { imageDataUrl, context, tone, maxLength } = RequestSchema.parse(body);

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing GEMINI_API_KEY" },
        { status: 500 },
      );
    }

    const client = new GoogleGenerativeAI(apiKey);
    const modelName = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";
    const model = client.getGenerativeModel({ model: modelName });

    const prompt = [
      "You are writing alt text for an image.",
      toneInstruction(tone),
      `Hard limit: ${maxLength} characters.`,
      "No hashtags. No emojis. No fluff. No guessing." +
        " If text is visible in the image, describe it exactly.",
      context ? `Context: ${context}` : null,
      "Return ONLY the alt text, nothing else.",
    ]
      .filter(Boolean)
      .join("\n");

    const base64 = imageDataUrl.split(",")[1] ?? "";
    const mime = imageDataUrl.match(/^data:(.*?);base64,/)?.[1] ?? "image/png";

    const res = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            { inlineData: { data: base64, mimeType: mime } },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.4,
      },
    });

    const alt = res.response.text().trim();
    return NextResponse.json({ alt });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
