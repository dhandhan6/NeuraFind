import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/auth";
import { v4 as uuid } from "uuid";

export async function POST(req: Request) {
	const session = await auth();
	const userId = (session?.user as any)?.id as string | undefined;
	if (!userId) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
	const { searchParams } = new URL(req.url);
	const provider = (searchParams.get("provider") || "stripe").toLowerCase();
	const id = uuid();
	await prisma.payment.create({ data: { userId, amountCents: 1000, currency: "USD", status: "pending", provider, providerId: id, description: "Pro subscription" } });
	return NextResponse.json({ id });
}