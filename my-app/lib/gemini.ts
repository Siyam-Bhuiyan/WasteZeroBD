import type { Candidate, Part } from "@google/genai";

// Browser-side stand-in for the Gemini SDK model. Calls go through /api/gemini.
export const geminiModel = {
  async generateContent(parts: Array<string | Part>) {
    const res = await fetch("/api/gemini", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ parts }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Gemini request failed");
    }
    return {
      response: {
        text: (): string => data.text,
        candidates: data.candidates as Candidate[] | undefined,
      },
    };
  },
};
