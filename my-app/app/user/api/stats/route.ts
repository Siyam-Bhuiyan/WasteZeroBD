import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/utils/db/dbConfig";
import { Reports, Rewards, Users } from "@/utils/db/schema";

// Community totals for the home and landing pages, counted in the database.
export async function GET() {
  try {
    const [[reports], [rewards], [users]] = await Promise.all([
      db
        .select({
          count: sql<number>`count(*)`.mapWith(Number),
          // Amounts are text like "2.5 kg"; add up the number in each
          kg: sql<number>`coalesce(sum(coalesce(substring(${Reports.amount} from '[0-9]+(?:\\.[0-9]+)?')::numeric, 0)), 0)`.mapWith(Number),
          collected: sql<number>`count(*) filter (where ${Reports.status} in ('verified', 'completed'))`.mapWith(Number),
        })
        .from(Reports),
      db.select({ points: sql<number>`coalesce(sum(${Rewards.points}), 0)`.mapWith(Number) }).from(Rewards),
      db.select({ count: sql<number>`count(*)`.mapWith(Number) }).from(Users),
    ]);

    const wasteKg = Math.round(reports.kg * 10) / 10;
    return NextResponse.json(
      {
        reports: reports.count,
        collected: reports.collected,
        wasteKg,
        points: rewards.points,
        members: users.count,
        co2Kg: Math.round(wasteKg * 0.5 * 10) / 10,
      },
      { headers: { "Cache-Control": "public, max-age=30, stale-while-revalidate=300" } }
    );
  } catch (error) {
    console.error("Error loading stats:", error);
    return NextResponse.json({ message: "Could not load stats." }, { status: 500 });
  }
}
