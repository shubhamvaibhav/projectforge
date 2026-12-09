import type { Config } from "tailwindcss";
const config: Config = { darkMode: "class", content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { brand: { 50: "#eef2ff", 100: "#e0e7ff", 600: "#4f46e5", 700: "#1e3a8a", 800: "#1e3a8a" }, accent: "#06b6d4" }, fontFamily: { sans: ["Inter", "sans-serif"], mono: ["JetBrains Mono", "monospace"] }, boxShadow: { soft: "0 12px 36px rgba(15,23,42,.07)" } } }, plugins: [] };
export default config;
