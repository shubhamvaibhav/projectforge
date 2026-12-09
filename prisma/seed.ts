import { PrismaClient, Role, ProjectStatus } from "@prisma/client";
import bcrypt from "bcryptjs";
const db = new PrismaClient();
async function main() {
  const hash = await bcrypt.hash("forge-demo", 10);
  const student = await db.user.upsert({ where: { email: "maya@student.demo" }, update: {}, create: { name: "Maya Patel", email: "maya@student.demo", passwordHash: hash, role: Role.STUDENT, university: "University of Toronto", bio: "Computer science student exploring human-centered software." } });
  const developer = await db.user.upsert({ where: { email: "alex@developer.demo" }, update: {}, create: { name: "Alex Chen", email: "alex@developer.demo", passwordHash: hash, role: Role.DEVELOPER, verified: true, skills: ["React", "TypeScript", "Node.js"], bio: "Full stack engineer helping students ship thoughtful projects." } });
  await db.user.upsert({ where: { email: "admin@projectforge.demo" }, update: {}, create: { name: "ProjectForge Admin", email: "admin@projectforge.demo", passwordHash: hash, role: Role.ADMIN } });
  const categories = [{ name: "Web Development", slug: "web-development", icon: "Code2" }, { name: "AI & Machine Learning", slug: "ai-machine-learning", icon: "BrainCircuit" }, { name: "Mobile Apps", slug: "mobile-apps", icon: "Smartphone" }, { name: "Data Science", slug: "data-science", icon: "ChartNoAxesCombined" }, { name: "Cybersecurity", slug: "cybersecurity", icon: "ShieldCheck" }, { name: "Cloud & DevOps", slug: "cloud-devops", icon: "Cloud" }];
  for (const category of categories) await db.category.upsert({ where: { slug: category.slug }, update: category, create: category });
  const cat = await db.category.findUniqueOrThrow({ where: { slug: "web-development" } });
  if (!(await db.project.findFirst({ where: { studentId: student.id } }))) await db.project.create({ data: { title: "Campus event discovery platform", description: "A responsive web app that helps students find campus events. I need event listings, filters by category and date, and a simple RSVP flow. Please include setup documentation and a short walkthrough of the code.", techStack: ["Next.js", "TypeScript", "PostgreSQL"], budgetMin: 400, budgetMax: 800, deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 21), status: ProjectStatus.OPEN, studentId: student.id, categoryId: cat.id, proposals: { create: { developerId: developer.id, amount: 620, deliveryDays: 14, coverLetter: "I can build this as a clean, accessible Next.js application with clear setup documentation and a code walkthrough tailored to your requirements." } } } });
  console.log("Seed complete. Demo password: forge-demo");
}
main().finally(() => db.$disconnect());
