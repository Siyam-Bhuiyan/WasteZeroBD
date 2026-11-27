import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

// Local photo storage for the demo (used instead of a cloud image service).
const extensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file was sent." }, { status: 400 });
  }
  const extension = extensions[file.type];
  if (!extension || file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: "Choose a JPG, PNG, WEBP or GIF image up to 5 MB." }, { status: 400 });
  }
  // The uploader's ID is kept in the file name so the admin can look photos up by user.
  const userId = Number(form!.get("userId")) || 0;
  const name = `u${userId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;

  const folder = path.join(process.cwd(), "uploads");
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, name), Buffer.from(await file.arrayBuffer()));

  return NextResponse.json({ url: `/user/api/uploads/${name}` });
}
