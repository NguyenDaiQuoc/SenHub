# SenHub Monorepo Structure

SenHub is a production-ready, scalable digital ecosystem for Gia Đình Phật Tử (GĐPT).

## Monorepo Architecture

```text
senhub/
├── apps/
│   ├── web/                # Next.js (App Router) - Admin & User Portal
│   ├── mobile/             # React Native (Expo) - Student & Leader App
│   ├── api/                # NestJS - Core Backend Services
│   └── ai-service/         # FastAPI - AI Microservice (Gemini integration)
├── packages/
│   ├── db/                 # Prisma Schema & Client
│   ├── ui/                 # Shared UI Components (Tailwind + shadcn)
│   ├── types/              # Shared TypeScript interfaces & enums
│   ├── config/             # Shared configuration (ESLint, Prettier, TS)
│   └── utils/              # Shared utility functions
├── docker/                 # Docker Compose & Dockerfiles
└── .env.example            # Environment variable templates
```

## Tech Stack

- **Frontend Web:** Next.js, TailwindCSS, shadcn/ui, Zustand, Framer Motion.
- **Mobile:** React Native (Expo).
- **Backend:** NestJS (Node.js).
- **Database:** PostgreSQL (via Prisma).
- **Caching & Real-time:** Redis.
- **Search:** Meilisearch.
- **AI:** FastAPI, Gemini API.

## Core Features

1. **Multi-tenant Architecture:** Dynamic UI and data isolation per GĐPT unit.
2. **Learning System:** Hierarchical levels (Mở Mắt → Lực) with multimedia lessons.
3. **Competition System:** Real-time quiz rooms with leaderboards.
4. **Management:** User, log (tuần ký), and document management.
5. **Real-time Chat:** WebSocket-based communication.
6. **AI Assistant:** Smart guide and creative asset generator.

---

*Note: This repository contains the core Web implementation and architectural definitions for the SenHub platform.*
