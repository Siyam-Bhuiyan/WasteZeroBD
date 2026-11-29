import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/utils/db/dbConfig";
import { Uploads } from "@/utils/db/schema";

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  // Only names produced by the upload route are served.
  const match = /^u\d+-\d+-[a-z0-9]+\.(jpg|png|webp|gif)$/.exec(name);
  if (!match) return new NextResponse("Not found", { status: 404 });
  const [photo] = await db.select().from(Uploads).where(eq(Uploads.name, name));
  if (!photo) return new NextResponse("Not found", { status: 404 });
  return new NextResponse(new Uint8Array(Buffer.from(photo.data, "base64")), {
    headers: { "Content-Type": photo.contentType, "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
