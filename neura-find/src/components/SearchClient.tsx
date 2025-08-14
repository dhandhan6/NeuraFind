"use client";

import { useState } from "react";
import Link from "next/link";

export default function SearchClient() {
	const [query, setQuery] = useState("");
	const [mode, setMode] = useState<"chat" | "web">("chat");
	const [loading, setLoading] = useState(false);
	const [resultId, setResultId] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);

	const onSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError(null);
		try {
			const res = await fetch("/api/search", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query, mode }) });
			if (!res.ok) throw new Error("Search failed");
			const data = await res.json();
			setResultId(data.id as string);
		} catch (err: any) {
			setError(err.message || "Failed");
		}
		setLoading(false);
	};

	return (
		<div className="space-y-4">
			<form onSubmit={onSubmit} className="flex gap-2">
				<input className="flex-1 border rounded px-3 py-2" placeholder="Ask anything or search the web..." value={query} onChange={(e) => setQuery(e.target.value)} />
				<select className="border rounded px-2" value={mode} onChange={(e) => setMode(e.target.value as any)}>
					<option value="chat">Chat</option>
					<option value="web">Web</option>
				</select>
				<button disabled={loading} className="bg-black text-white rounded px-3 py-2">{loading ? "Searching..." : "Search"}</button>
			</form>
			{error && <p className="text-red-600 text-sm">{error}</p>}
			{resultId && <p>View results: <Link className="underline" href={`/search/${resultId}`}>Open</Link></p>}
		</div>
	);
}