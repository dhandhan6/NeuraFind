# NeuraFind

AI answers + web search with authentication, history, billing mock, and admin-ready schema.

## Quick start

1. Install deps:

```bash
npm install
```

2. Create `.env` (already generated) and run database:

```bash
npm run prisma:migrate
```

3. Dev:

```bash
npm run dev
```

4. Build & start:

```bash
npm run build
npm start
```

## Features

- Fast web results via DuckDuckGo scraping
- Chat mode placeholder (LLM-ready)
- Email/password auth (NextAuth v5 Credentials)
- Prisma + SQLite with models for users, sessions, queries, results, payments, subscriptions
- Search history per user
- Billing page with mock Stripe/Razorpay checkout
- Minimal UI using Tailwind

Replace the chat placeholder and payment mocks with your providers for production.
