import { NextResponse } from "next/server";

// Image analysis runs on the server so the API key stays in .env.
// If the AI service is unavailable, a sample answer is returned and marked `mock: true`.

type Task = "identify" | "verify" | "recommend";

const prompts: Record<Task, (body: { wasteType?: string; amount?: string }) => string> = {
  identify: () => `You are an expert in waste management and recycling. Analyze this image and respond in JSON:
{"wasteType": "type of waste, e.g. plastic, paper, glass, metal, organic",
 "quantity": "estimated quantity with unit (kg or liters)",
 "confidence": number between 0 and 1}`,
  verify: ({ wasteType, amount }) => `You are an expert in waste management. A collector uploaded this photo of collected waste.
Reported waste type: ${wasteType}. Reported amount: ${amount}. Respond in JSON:
{"wasteTypeMatch": true or false, "quantityMatch": true or false, "confidence": number between 0 and 1}`,
  recommend: () => `You are an expert in waste management and recycling. Analyze this image and respond in JSON.
Every value must be a plain text string:
{"method": "the most appropriate recycling method",
 "facilities": "recycling facilities or disposal methods and how to find them",
 "environmentalImpact": "impact of proper recycling compared with improper disposal",
 "recommendations": "practical steps for handling and preparing this waste"}`,
};

const samples = {
  identify: { wasteType: "Plastic", quantity: "2 kg", confidence: 0.9 },
  verify: { wasteTypeMatch: true, quantityMatch: true, confidence: 0.9 },
  recommend: {
    method: "Sort the item by material, rinse it and send it to a recycler that accepts that material.",
    facilities: "Ask your local city corporation or a nearby scrap dealer (bhangari shop) about drop-off points.",
    environmentalImpact: "Recycling saves raw material and energy and keeps waste out of drains, rivers and landfill.",
    recommendations: "Keep recyclables clean and dry, separate them from food waste, and flatten bulky items.",
  },
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const task = body?.task as Task;
  const image = /^data:(image\/[\w.+-]+);base64,(.+)$/.exec(body?.image ?? "");

  if (!prompts[task] || !image) {
    return NextResponse.json({ error: "A valid task and image are required." }, { status: 400 });
  }

  try {
    const key = process.env.APP_GEMINI_API_KEY;
    if (!key) throw new Error("APP_GEMINI_API_KEY is not set");
    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompts[task](body) },
                { inlineData: { mimeType: image[1], data: image[2] } },
              ],
            },
          ],
          generationConfig: { responseMimeType: "application/json" },
        }),
        signal: AbortSignal.timeout(25000),
      }
    );
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || `AI request failed (${response.status})`);

    return NextResponse.json({
      result: JSON.parse(data.candidates[0].content.parts[0].text),
      mock: false,
    });
  } catch (error: any) {
    console.error("AI unavailable, returning a sample answer:", error.message);
    return NextResponse.json({ result: samples[task], mock: true });
  }
}
