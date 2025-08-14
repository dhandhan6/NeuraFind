import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(_req: Request, context: any) {
	const { id } = context.params as { id: string };
	const search = await prisma.searchQuery.findUnique({ where: { id }, include: { results: { orderBy: { rank: "asc" } } } });
	if (!search) return NextResponse.json({ message: "Not found" }, { status: 404 });
	return NextResponse.json(search);
}