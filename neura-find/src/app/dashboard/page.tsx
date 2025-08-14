import Link from "next/link";
import SearchClient from "@/components/SearchClient";
import { prisma } from "@/lib/db";
import { auth } from "@/auth";

export default async function DashboardPage() {
	const session = await auth();
	const userId = (session?.user as any)?.id as string | undefined;
	const recent = userId ? await prisma.searchQuery.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 10 }) : [];
	return (
		<div className="max-w-3xl mx-auto p-6 space-y-8">
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-bold">NeuraFind</h1>
				<div className="space-x-4 text-sm">
					<Link href="/billing" className="underline">Billing</Link>
					<Link href="/api/auth/signout" className="underline">Sign out</Link>
				</div>
			</div>
			<SearchClient />
			<div>
				<h2 className="font-semibold mb-2">Recent searches</h2>
				<ul className="list-disc pl-5 space-y-1">
					{recent.map((s: { id: string; query: string; mode: string }) => (
						<li key={s.id}><Link className="underline" href={`/search/${s.id}`}>{s.query}</Link> — {s.mode}</li>
					))}
					{recent.length === 0 && <li className="list-none text-sm text-gray-500">No history yet</li>}
				</ul>
			</div>
		</div>
	);
}