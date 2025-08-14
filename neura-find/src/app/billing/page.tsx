"use client";

import { useState } from "react";

export default function BillingPage() {
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState<string | null>(null);

	const startCheckout = async (provider: "stripe" | "razorpay") => {
		setLoading(true);
		setMessage(null);
		const res = await fetch(`/api/billing/checkout?provider=${provider}`, { method: "POST" });
		const data = await res.json();
		if (!res.ok) setMessage(data.message || "Error");
		else setMessage(`Started ${provider} checkout (mock): ${data.id}`);
		setLoading(false);
	};

	return (
		<div className="max-w-xl mx-auto p-6 space-y-6">
			<h1 className="text-2xl font-bold">Plans</h1>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<div className="border rounded p-4">
					<h2 className="font-semibold">Free</h2>
					<p className="text-sm">Basic usage with limited searches</p>
					<button disabled className="mt-2 border rounded px-3 py-2">Current</button>
				</div>
				<div className="border rounded p-4">
					<h2 className="font-semibold">Pro</h2>
					<p className="text-sm">Unlimited searches, priority speed</p>
					<div className="flex gap-2 mt-2">
						<button disabled={loading} onClick={() => startCheckout("stripe")} className="bg-black text-white rounded px-3 py-2">Stripe</button>
						<button disabled={loading} onClick={() => startCheckout("razorpay")} className="bg-black text-white rounded px-3 py-2">Razorpay</button>
					</div>
				</div>
			</div>
			{message && <p className="text-sm">{message}</p>}
		</div>
	);
}