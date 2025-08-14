import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/db";
import { z } from "zod";
import bcrypt from "bcryptjs";

const credentialsSchema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
});

export const {
	auth,
	signIn,
	signOut,
	handlers: { GET, POST },
} = NextAuth({
	adapter: PrismaAdapter(prisma),
	providers: [
		Credentials({
			name: "Credentials",
			credentials: {
				email: { label: "Email", type: "email" },
				password: { label: "Password", type: "password" },
			},
			async authorize(credentials) {
				const parsed = credentialsSchema.safeParse(credentials);
				if (!parsed.success) return null;
				const { email, password } = parsed.data;
				const user = await prisma.user.findUnique({ where: { email } });
				if (!user || !user.hashedPassword) return null;
				const valid = await bcrypt.compare(password, user.hashedPassword);
				if (!valid) return null;
				return { id: user.id, name: user.name ?? undefined, email: user.email ?? undefined };
			},
		}),
	],
	secret: process.env.NEXTAUTH_SECRET,
	trustHost: true,
	pages: {
		signIn: "/signin",
	},
});