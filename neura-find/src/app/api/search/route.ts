import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { auth } from "@/auth";
import { search as ddgSearch, SafeSearchType } from "duck-duck-scrape";

const bodySchema = z.object({
	query: z.string().min(1),
	mode: z.enum(["chat", "web"]),
});

export async function POST(req: Request) {
	try {
		const session = await auth();
		const userId = (session?.user as any)?.id as string | undefined;
		const json = await req.json();
		const parsed = bodySchema.safeParse(json);
		if (!parsed.success) return NextResponse.json({ message: "Invalid" }, { status: 400 });
		const { query, mode } = parsed.data;
		const created = await prisma.searchQuery.create({ data: { query, mode, userId } });
		if (mode === "web") {
			const results = await ddgSearch(query, { safeSearch: SafeSearchType.STRICT, locale: "en-us" });
			const list = (results.results ?? []).slice(0, 8).map((r, i) => ({
				title: r.title ?? r.url ?? "Untitled",
				url: r.url ?? "",
				snippet: r.description ?? "",
				source: "duckduckgo",
				rank: i + 1,
			}));
			await prisma.searchResult.createMany({ data: list.map((r) => ({ ...r, searchQueryId: created.id })) });
		}
		if (mode === "chat") {
			await prisma.searchResult.create({ data: { searchQueryId: created.id, title: "Chat response", url: "", snippet: `You asked: ${query}`, source: "chat", rank: 1 } });
		}
		return NextResponse.json({ id: created.id });
	} catch {
		return NextResponse.json({ message: "Error" }, { status: 500 });
	}
}