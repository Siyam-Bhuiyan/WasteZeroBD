import { shrinkImage } from "@/utils/shrinkImage";

// Uploads a photo to the app and returns the URL it can be shown from.
export async function uploadImage(file: File, userId: string | number): Promise<string> {
  const form = new FormData();
  form.append("file", await shrinkImage(file));
  form.append("userId", String(userId));
  const response = await fetch("/user/api/uploads", { method: "POST", body: form });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Upload failed.");
  return data.url;
}
