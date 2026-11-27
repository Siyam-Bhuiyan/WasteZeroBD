import { NextResponse } from "next/server";
import { readdir } from "fs/promises";
import path from "path";

export async function GET(request: Request) {
  const userId = Number(new URL(request.url).searchParams.get("userId"));
  if (!userId) {
    return NextResponse.json({ error: "User ID is required" }, { status: 400 });
  }
  const files = await readdir(path.join(process.cwd(), "uploads")).catch(() => [] as string[]);
  const images = files
    .filter((name) => name.startsWith(`u${userId}-`))
    .map((name) => ({ secure_url: `/user/api/uploads/${name}` }));
  return NextResponse.json({ success: true, images });
}
