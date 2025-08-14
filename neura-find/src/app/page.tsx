import Link from "next/link";

export default function Home() {
	return (
		<div className="min-h-screen flex items-center justify-center p-8">
			<div className="text-center space-y-4">
				<h1 className="text-4xl font-bold">NeuraFind</h1>
				<p className="text-gray-600">AI answers + web results. Fast. International.</p>
				<Link href="/signin" className="bg-black text-white rounded px-4 py-2">Get started</Link>
			</div>
		</div>
	);
}
