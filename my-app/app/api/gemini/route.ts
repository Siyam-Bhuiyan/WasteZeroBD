import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

// Runs on the server so the API key is never sent to the browser.
export async function POST(request: Request) {
  const apiKey = process.env.APP_GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "APP_GEMINI_API_KEY is not set" }, { status: 500 });
  }

  try {
    const { parts } = await request.json();
    if (!Array.isArray(parts) || parts.length === 0) {
      return NextResponse.json({ error: "parts must be a non-empty array" }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey });
    const result = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents: parts,
    });

    return NextResponse.json({
      text: result.text,
      candidates: result.candidates,
    });
  } catch (error) {
    console.error("Gemini request failed:", error);
    return NextResponse.json({ error: "Gemini request failed" }, { status: 502 });
  }
}
