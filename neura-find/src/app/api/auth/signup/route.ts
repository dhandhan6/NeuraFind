import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { NextResponse } from "next/server";

const bodySchema = z.object({
	email: z.string().email(),
	name: z.string().min(1),
	password: z.string().min(6),
});

export async function POST(req: Request) {
	try {
		const json = await req.json();
		const parsed = bodySchema.safeParse(json);
		if (!parsed.success) {
			return NextResponse.json({ message: "Invalid input" }, { status: 400 });
		}
		const { email, name, password } = parsed.data;
		const existing = await prisma.user.findUnique({ where: { email } });
		if (existing) {
			return NextResponse.json({ message: "User already exists" }, { status: 409 });
		}
		const hashedPassword = await bcrypt.hash(password, 10);
		await prisma.user.create({ data: { email, name, hashedPassword } });
		return NextResponse.json({ ok: true });
	} catch {
		return NextResponse.json({ message: "Unexpected error" }, { status: 500 });
	}
}