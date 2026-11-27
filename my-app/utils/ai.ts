import { toast } from "react-hot-toast";

// Asks the server to analyze a waste photo (a data: URL).
export async function analyzeWaste(
  task: "identify" | "verify" | "recommend",
  image: string,
  details: { wasteType?: string; amount?: string } = {}
) {
  const response = await fetch("/user/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task, image, ...details }),
  });
  if (!response.ok) throw new Error("Image analysis failed.");
  const { result, mock } = await response.json();
  if (mock) toast("The AI service is unavailable, so this is a sample result.", { icon: "ℹ️" });
  return result;
}
