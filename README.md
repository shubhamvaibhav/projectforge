# ProjectForge CS

A student and developer project marketplace built with Next.js 15, TypeScript, Tailwind CSS, Prisma, PostgreSQL, and NextAuth.

## Local setup

1. Install Node.js 20 or newer and PostgreSQL.
2. Copy `.env.example` to `.env` and set `DATABASE_URL`, `NEXTAUTH_URL`, and a strong `NEXTAUTH_SECRET`.
3. Install dependencies with `npm install`.
4. Generate the Prisma client and create the schema with `npm run db:generate` and `npm run db:push`.
5. Load sample accounts and projects with `npm run db:seed`.
6. Start the app with `npm run dev` and open `http://localhost:3000`.

Demo users use the password `forge-demo`:

- `maya@student.demo` — student
- `alex@developer.demo` — verified developer
- `admin@projectforge.demo` — admin

## Included flows

- Email/password registration and sign-in; optional Google and GitHub OAuth when credentials are configured.
- Role based student, developer, and admin workspaces.
- Project creation with local uploads stored under `public/uploads` (10 MB maximum per file).
- Open project listing, developer proposals, and student proposal acceptance.
- Demo escrow state transitions: fund a project to mark funds held, then approve delivery to release the hold.
- Project messaging, notifications, and review API foundations.
- Responsive light and dark themes.

## Payment and integrity notes

Payments are simulated. No card is charged, and no real funds are held, refunded, or paid out. `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` are placeholders for a future provider integration; live payments require provider checkout, signed webhook verification, idempotency, reconciliation, and operational dispute handling.

ProjectForge is intended for permitted tutoring, mentoring, and academic collaboration. Students must follow institutional course policies; the marketplace must not be used to misrepresent authorship or bypass academic integrity rules.

## Production considerations

Use managed object storage instead of local uploads for multi-instance deployments, configure an email provider and account verification, add rate limiting and audit logging to write routes, and complete payment-provider and privacy/legal configuration before accepting live transactions.
