import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function SearchDetails({ params }: any) {
	const { id } = params as { id: string };
	const search = await prisma.searchQuery.findUnique({ where: { id }, include: { results: { orderBy: { rank: "asc" } } } });
	if (!search) return <div className="p-6">Not found</div>;
	return (
		<div className="max-w-3xl mx-auto p-6 space-y-6">
			<Link href="/dashboard" className="underline">← Back</Link>
			<h1 className="text-2xl font-bold">{search.query}</h1>
			<p className="text-sm text-gray-600">Mode: {search.mode}</p>
			<div className="space-y-3">
				{search.results.map((r: { id: string; url: string; title: string; snippet: string | null; source: string }) => (
					<div key={r.id} className="border rounded p-3">
						{r.url ? <a href={r.url} target="_blank" className="font-semibold underline" rel="noreferrer">{r.title}</a> : <p className="font-semibold">{r.title}</p>}
						{r.snippet && <p className="text-sm mt-1">{r.snippet}</p>}
						<p className="text-xs text-gray-500">Source: {r.source}</p>
					</div>
				))}
				{search.results.length === 0 && <p className="text-sm text-gray-500">No results yet. Try again.</p>}
			</div>
		</div>
	);
}