import { search as ddgSearch, SafeSearchType } from "duck-duck-scrape";

export type WebResult = { title: string; url: string; snippet?: string };

export async function searchWeb(query: string): Promise<WebResult[]> {
	const res = await ddgSearch(query, { safeSearch: SafeSearchType.STRICT, locale: "en-us" });
	const list = (res.results ?? []).slice(0, 10).map((r) => ({
		title: r.title ?? r.url ?? "Untitled",
		url: r.url ?? "",
		snippet: r.description ?? "",
	}));
	return list;
}

export async function chatAnswer(query: string): Promise<string> {
	// Placeholder: in a real app, call an LLM provider.
	return `I am NeuraFind. Here's a concise response to: "${query}"`;
}