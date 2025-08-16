# Nearbuy-style Backend Starter

A production-ready starter for a local-deals marketplace (like Nearbuy).

## Stack
- Node.js + Express + TypeScript
- Prisma ORM + PostgreSQL
- JWT Auth (access + refresh tokens)
- Zod validation
- Redis-ready (rate limiting, caching stubs)
- Multer stubs for uploads (can swap to S3/Cloud storage)
- Clean architecture: routes → controllers → services → db
- Centralized error handling & logging

## Quick Start
```bash
# in repo root
cd apps/api
cp .env.example .env  # fill values
npm install
npx prisma generate
npm run dev
```

## Services to build next
- Payments: Razorpay/Stripe integration
- Search: PostgreSQL full-text (or Elastic/OpenSearch)
- Notifications: Email/SMS/Push via queue
- Analytics & admin dashboard
```