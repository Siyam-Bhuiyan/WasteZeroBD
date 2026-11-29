import { toast } from "react-hot-toast";
import { shrinkImage } from "@/utils/shrinkImage";

// Asks the server to analyze a waste photo (a data: URL).
export async function analyzeWaste(
  task: "identify" | "verify" | "recommend",
  image: string,
  details: { wasteType?: string; amount?: string } = {}
) {
  const smaller = await shrinkImage(await (await fetch(image)).blob());
  const response = await fetch("/user/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task, image: await toDataUrl(smaller), ...details }),
  });
  if (!response.ok) throw new Error("Image analysis failed.");
  const { result, mock } = await response.json();
  if (mock) toast("The AI service is unavailable, so this is a sample result.", { icon: "ℹ️" });
  return result;
}

const toDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
