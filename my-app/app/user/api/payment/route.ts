import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/utils/db/dbConfig";
import { Payment, Users, Notifications } from "@/utils/db/schema";

const types = ["certificate", "buySell", "residential"];

// Demo payment: no money moves. The payment is recorded so it shows up for the admin.
export async function POST(request: Request) {
  try {
    const { userEmail, amount, type, notificationId } = await request.json();
    const value = Math.round(Number(amount));
    if (!userEmail || !types.includes(type) || !(value > 0)) {
      return NextResponse.json({ message: "Missing or invalid payment details." }, { status: 400 });
    }
    const [user] = await db.select().from(Users).where(eq(Users.email, userEmail)).execute();
    if (!user) {
      return NextResponse.json({ message: "Please log in again." }, { status: 404 });
    }
    const transactionId = `DEMO_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    await db.insert(Payment).values({
      transactionId,
      userEmail: user.email,
      userName: user.name,
      type,
      amount: value,
      date: new Date(),
    });
    if (notificationId) {
      await db.update(Notifications).set({ isRead: true }).where(eq(Notifications.id, Number(notificationId)));
    }
    return NextResponse.json({ success: true, transactionId });
  } catch (error) {
    console.error("Error recording payment:", error);
    return NextResponse.json({ message: "Payment failed. Please try again." }, { status: 500 });
  }
}
