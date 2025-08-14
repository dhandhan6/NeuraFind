import Link from "next/link";

export default function Nav() {
	return (
		<nav className="w-full border-b">
			<div className="max-w-5xl mx-auto flex items-center justify-between p-3">
				<Link href="/dashboard" className="font-semibold">NeuraFind</Link>
				<div className="space-x-4 text-sm">
					<Link href="/dashboard" className="underline">Home</Link>
					<Link href="/billing" className="underline">Billing</Link>
				</div>
			</div>
		</nav>
	);
}