import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
export const metadata: Metadata = { title: "ProjectForge CS — Build better, learn together", description: "Connect with verified developers and mentors to bring your computer science projects to life." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body className="bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100"><ThemeProvider><SiteHeader/><main>{children}</main><Footer/></ThemeProvider></body></html>; }
