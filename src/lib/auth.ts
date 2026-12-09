import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import { compare } from "bcryptjs";
import { db } from "@/lib/db";
export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [CredentialsProvider({ name: "Email", credentials: { email: { label: "Email", type: "email" }, password: { label: "Password", type: "password" } }, async authorize(credentials) { if (!credentials?.email || !credentials.password) return null; const user = await db.user.findUnique({ where: { email: credentials.email } }); if (!user?.passwordHash || !(await compare(credentials.password, user.passwordHash))) return null; return { id: user.id, name: user.name, email: user.email, image: user.image, role: user.role }; } }),
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? [GoogleProvider({ clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET })] : []),
    ...(process.env.GITHUB_ID && process.env.GITHUB_SECRET ? [GitHubProvider({ clientId: process.env.GITHUB_ID, clientSecret: process.env.GITHUB_SECRET })] : [])],
  callbacks: { async signIn({ user }) { if (!user.email) return false; await db.user.upsert({ where: { email: user.email }, update: { name: user.name ?? "User", image: user.image }, create: { email: user.email, name: user.name ?? "User", image: user.image } }); return true; }, async jwt({ token }) { if (token.email) { const user = await db.user.findUnique({ where: { email: token.email } }); if (user) { token.sub = user.id; token.role = user.role; } } return token; }, async session({ session, token }) { if (session.user) { session.user.id = token.sub!; session.user.role = token.role as "STUDENT" | "DEVELOPER" | "ADMIN"; } return session; } },
  pages: { signIn: "/login" }
};
