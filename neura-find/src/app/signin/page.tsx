"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignInPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const onSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError(null);
		try {
			const res = await fetch("/api/auth/callback/credentials", {
				method: "POST",
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				body: new URLSearchParams({ email, password, callbackUrl: "/dashboard" }).toString(),
			});
			if (res.redirected) {
				window.location.href = res.url;
				return;
			}
			if (!res.ok) throw new Error("Invalid credentials");
		} catch (err: any) {
			setError(err.message || "Failed to sign in");
		}
		setLoading(false);
	};

	return (
		<div className="min-h-screen flex items-center justify-center p-6">
			<form onSubmit={onSubmit} className="w-full max-w-sm space-y-4">
				<h1 className="text-2xl font-bold text-center">Sign in to NeuraFind</h1>
				<input className="w-full border rounded px-3 py-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
				<input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
				{error && <p className="text-red-600 text-sm">{error}</p>}
				<button disabled={loading} className="w-full bg-black text-white rounded px-3 py-2">{loading ? "Signing in..." : "Sign in"}</button>
				<p className="text-center text-sm">No account? <Link className="underline" href="/signup">Create one</Link></p>
			</form>
		</div>
	);
}