import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

const types: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
};

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  // Only names produced by the upload route are served.
  const match = /^u\d+-\d+-[a-z0-9]+\.(jpg|png|webp|gif)$/.exec(name);
  if (!match) return new NextResponse("Not found", { status: 404 });
  try {
    const file = await readFile(path.join(process.cwd(), "uploads", name));
    return new NextResponse(new Uint8Array(file), {
      headers: { "Content-Type": types[match[1]], "Cache-Control": "public, max-age=31536000, immutable" },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
