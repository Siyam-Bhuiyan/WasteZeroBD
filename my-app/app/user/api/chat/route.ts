import { NextResponse } from "next/server";

// Chat assistant. Runs on the server so the API key stays in .env.
// If the AI service is unavailable, a prepared answer is returned and marked `mock: true`.

type Message = { role: "user" | "assistant"; text: string };

const instructions = `You are "Zero", the friendly assistant of WasteZero Bangladesh, a web app for reporting, collecting and recycling waste.
Answer questions about the app, waste, recycling and the environment. Politely decline unrelated requests.
Reply in the language the user writes in (English or Bangla). Keep answers short, under 90 words, in plain text without markdown.
If you do not know something about the app, say so instead of inventing it.

Facts about the app:
- Log in with the Login button at the top of the app.
- Report waste: upload a photo, press Verify Waste, set the location on the map, submit. Earns 10 points.
- Collect waste: start a task, then upload a photo to verify it. Earns 10 to 59 points.
- Rewards: redeem points. Leaderboard: ranks members by points.
- Recycling AI: upload a photo to get a recycling plan and download it as a PDF.
- Marketplace: buy or sell recyclable materials.
- Residential pickup: send location and photo. Covers Dhanmondi and Mohammadpur only. Tk 500 after a cleaner is assigned. Hours: Mon-Fri 8 AM-6 PM, Saturday 9 AM-4 PM, Sunday closed.
- Certificate: answer five questions, wait for admin review, pay Tk 500, then print the certificate.
- All payments are a demo; no real money is charged.`;

const prepared: [RegExp, string][] = [
  [/report/i, "To report waste, open Report waste, upload a photo, press Verify Waste, set the location and submit. You earn 10 points."],
  [/collect/i, "Open Collect waste, start a task, clear it and upload a photo to verify it. You earn 10 to 59 points."],
  [/point|reward/i, "You earn points by reporting and collecting waste, and you can spend them on the Rewards page."],
  [/pickup|residential|home/i, "Residential pickup covers Dhanmondi and Mohammadpur. Send your location and a photo. The fee is Tk 500 (demo payment)."],
  [/certificate/i, "Answer the five certificate questions, wait for admin review, pay the Tk 500 demo fee, then print your certificate."],
  [/sell|buy|market/i, "Use the Marketplace to list recyclable materials for sale or to buy them from others."],
  [/recycl|plastic|paper|metal|glass|organic|battery/i, "Keep recyclables clean and dry and sort them by material. For a plan for a specific item, upload its photo on the Recycling AI page."],
];

const fallback = (question: string) =>
  prepared.find(([pattern]) => pattern.test(question))?.[1] ??
  "I can help with reporting waste, collecting it, points, pickup, certificates, the marketplace and recycling.";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const messages: Message[] = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m: any) => (m?.role === "user" || m?.role === "assistant") && typeof m.text === "string" && m.text.trim())
    .slice(-11) // an odd number, so the history starts and ends with the user
    .map((m: Message) => ({ role: m.role, text: m.text.slice(0, 600) }));
  while (messages[0]?.role === "assistant") messages.shift();

  const last = messages[messages.length - 1];
  if (last?.role !== "user") {
    return NextResponse.json({ error: "A message is required." }, { status: 400 });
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
          systemInstruction: { parts: [{ text: instructions }] },
          contents: messages.map((m) => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: m.text }],
          })),
        }),
        signal: AbortSignal.timeout(25000),
      }
    );
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || `AI request failed (${response.status})`);

    const reply = (data.candidates?.[0]?.content?.parts ?? [])
      .map((part: { text?: string }) => part.text ?? "")
      .join("")
      .replace(/\*\*/g, "")
      .trim();
    if (!reply) throw new Error("The AI returned an empty reply");

    return NextResponse.json({ reply, mock: false });
  } catch (error: any) {
    console.error("Chat AI unavailable, returning a prepared answer:", error.message);
    return NextResponse.json({ reply: fallback(last.text), mock: true });
  }
}
