# Prime Hip — Canine THR Lead Generation Website

## Overview

Production-grade, SEO-optimised lead generation website for Prime Hip — a Made in India, medical-grade canine total hip replacement (THR) implant system invented by Dr. Kunal Sharma.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/prime-hip)
- **API framework**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **AI**: Anthropic Claude (claude-sonnet-4-6) via Replit AI Integrations (no API key needed)
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **API codegen**: Orval (from OpenAPI spec)

## Brand

- **Primary**: Teal `#00B5A3`
- **Background**: White
- **Text**: Near-black `#0A0A0A`
- **Font**: Inter

## Pages

- `/` — Home: Hero, stats, audience CTAs, testimonials
- `/product` — Product & Technology: implant specs, biomechanics, materials
- `/clinical-cases` — Cases & Testimonials: gallery, testimonials, outcomes
- `/for-pet-owners` — Pet Owner Education: hip dysplasia info, FAQ
- `/find-a-surgeon` — Certified Surgeon Directory
- `/about` — Dr. Kunal Sharma inventor story
- `/contact` — Lead form + Book Demo

## Global Components

- Sticky Navbar with "Book a Demo" CTA
- Floating AI chatbot widget (Claude-powered, all pages)
- Footer
- Cookie consent banner

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express 5 API (port 8080, path /api)
│   └── prime-hip/          # React + Vite frontend (port 25740, path /)
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas
│   ├── db/                 # Drizzle ORM schema + DB connection
│   └── integrations-anthropic-ai/  # Anthropic AI client + utilities
├── scripts/
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Database Schema

- `leads` — Captured leads (name, email, phone, clinic, city, message, lead_type)
- `conversations` — AI chatbot conversation sessions
- `messages` — Messages within conversations

## API Endpoints

- `GET /api/healthz` — Health check
- `POST /api/leads` — Capture a lead
- `GET /api/leads` — List all leads
- `POST /api/anthropic/conversations` — Create chat session
- `GET /api/anthropic/conversations/:id` — Get conversation with messages
- `DELETE /api/anthropic/conversations/:id` — Delete conversation
- `POST /api/anthropic/conversations/:id/messages` — Send message (SSE stream)
- `GET /api/anthropic/conversations/:id/messages` — Get message history

## CRM Integration

The lead capture endpoint (`POST /api/leads`) stores leads in the database. To forward to a CRM webhook, add the webhook URL as `CRM_WEBHOOK_URL` in secrets and update `artifacts/api-server/src/routes/leads.ts`.

## Development

```bash
# Install all dependencies
pnpm install

# Run API server
pnpm --filter @workspace/api-server run dev

# Run frontend
pnpm --filter @workspace/prime-hip run dev

# Push DB schema changes
pnpm --filter @workspace/db run push

# Run codegen after OpenAPI spec changes
pnpm --filter @workspace/api-spec run codegen
```
