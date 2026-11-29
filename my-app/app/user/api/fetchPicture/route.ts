import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/utils/db/dbConfig";
import { Uploads } from "@/utils/db/schema";

export async function GET(request: Request) {
  const userId = Number(new URL(request.url).searchParams.get("userId"));
  if (!userId) {
    return NextResponse.json({ error: "User ID is required" }, { status: 400 });
  }
  const files = await db
    .select({ name: Uploads.name })
    .from(Uploads)
    .where(eq(Uploads.userId, userId))
    .orderBy(desc(Uploads.createdAt));
  const images = files.map(({ name }) => ({ secure_url: `/user/api/uploads/${name}` }));
  return NextResponse.json({ success: true, images });
}
