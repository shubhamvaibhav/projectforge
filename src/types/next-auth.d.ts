import "next-auth";
import type { DefaultSession } from "next-auth";
declare module "next-auth" { interface Session { user: { id: string; role: "STUDENT" | "DEVELOPER" | "ADMIN" } & DefaultSession["user"] } }
declare module "next-auth/jwt" { interface JWT { role?: "STUDENT" | "DEVELOPER" | "ADMIN" } }
