# Tenant App - Enterprise Multi-Tenant PropTech SaaS Blueprint

## 1) Architecture Overview

This repository provides a **microservices-ready modular monolith** design using NestJS + Prisma + PostgreSQL with organization-based tenancy.

### Core principles
- **Tenant isolation:** organization-scoped data via `organizationId` and enforced middleware/guards.
- **Stateless API:** horizontal scale through container replicas behind LB.
- **Domain events + queues:** async workflows (notifications, analytics refresh, AI post-processing) via BullMQ + Redis.
- **Feature-gated plans:** Starter/Growth/Enterprise capabilities enforced at request layer.
- **Global readiness:** timezone, locale, multi-currency, tax entities, region-aware billing/payment strategy.

### Suggested backend module map
- `auth` / `users` / `organizations` / `memberships` (org RBAC)
- `properties` / `portfolios` / `leases` / `payments`
- `subscriptions` + `stripe` (webhooks, billing sync)
- `maintenance` + `ai` (AI triage and emergency escalation)
- `analytics` (portfolio, org, and platform KPIs)
- `audit` and `activity` logging
- `documents` (encrypted storage + signed URLs)

### Tenant isolation model
1. Every business entity carries `organizationId` (except platform-level reference tables).
2. `TenantContextMiddleware` extracts org context from auth + headers.
3. Repository/Prisma layer must enforce auto-scoping by org.
4. Super admin bypass is explicit and auditable.

### Clean architecture alignment
- **Domain:** entities, value objects, domain events.
- **Application:** use cases, orchestration, DTO mapping.
- **Infrastructure:** Prisma repositories, Redis, Stripe/OpenAI/S3 adapters.
- **Interface:** controllers, guards, middleware.

---

## 2) Database Schema (Prisma)

Full schema is in `backend/prisma/schema.prisma` and includes required entities:
- Users, Organizations, Memberships, Roles, Permissions
- Properties, Portfolios, Buildings, Units, Leases
- Payments, Subscriptions, Invoices
- MaintenanceRequests, MaintenanceAIResults
- Messages, Conversations
- Documents, Notices, Visitors, CommunityPosts
- AnalyticsSnapshots, AuditLogs, ActivityLogs
- TaxRates, Currencies, ApiKeys

Schema includes:
- Enum-based state modeling
- Composite unique constraints (e.g. unit uniqueness per property)
- Indexing for tenant-aware access patterns
- Cascading/set-null delete behaviors

---

## 3) Backend Modules

Current scaffold files:
- `backend/src/main.ts`: Nest bootstrap + OpenAPI docs.
- `backend/src/app.module.ts`: root module.
- `backend/src/modules/health/*`: health endpoint (`/api/v1/health`).
- `backend/src/common/middleware/tenant-context.middleware.ts`: org context extraction.
- `backend/src/common/guards/feature-access.guard.ts`: feature gating skeleton.

Recommended next:
- Implement Prisma service extension for automatic organization scoping.
- Add RBAC decorators and policy handlers (Casl or policy engine).
- Add rate limiter, request tracing, and correlation IDs.

---

## 4) Stripe Subscription Integration

Implemented scaffold:
- `backend/src/modules/subscriptions/subscription.service.ts`: plan feature matrix and limits.
- `backend/src/modules/stripe/stripe-webhook.service.ts`: webhook signature and update mapping skeleton.

Production checklist:
- Secure webhook validation (`stripe.webhooks.constructEvent`).
- Idempotent event processing table.
- Trial lifecycle and cancellation grace period handling.
- Metered unit usage reporting to Stripe.

---

## 5) AI Triage Module

Implemented scaffold:
- `backend/src/modules/ai/ai-triage.service.ts`

Behavior:
- Accept maintenance description
- Classify category/urgency
- Return action + troubleshooting
- Fallback behavior if input is missing

Production checklist:
- OpenAI structured output schema validation (zod/json schema)
- Retry + circuit breaker
- Emergency escalation to notification channel
- Persist prompt/response metadata in `MaintenanceAIResult`

---

## 6) Analytics Module

Implemented scaffold:
- `backend/src/modules/analytics/analytics.service.ts`

KPIs to materialize:
- Occupancy rate, collection rate, late trends
- Maintenance resolution time and cost per property
- Revenue forecast and churn indicators
- Platform MRR/ARR/LTV and plan distribution

Execution approach:
- Daily snapshots into `AnalyticsSnapshot`
- Redis cache for dashboard reads
- BullMQ scheduled recomputation jobs

---

## 7) Web Frontend (Next.js App Router)

Scaffold:
- `web/app/page.tsx`

Recommended structure:
- `app/(dashboard)/[organizationSlug]/...`
- React Query for API state
- i18n route segment strategy (`/en`, `/fr`, etc.)
- Shared UI package for web/mobile parity where feasible

---

## 8) Mobile Frontend (React Native / Expo)

Scaffold:
- `mobile/src/App.tsx`

Recommended implementation:
- Shared SDK package for auth/session/org context
- Push workflows for rent reminders + emergency maintenance alerts
- Offline queue for low-connectivity field teams

---

## 9) Deployment Setup

Included:
- `backend/Dockerfile`
- `docker-compose.yml` (postgres, redis, api)
- `infra/k8s/api-deployment.yaml` (starter deployment/service)
- `infra/nginx/nginx.conf` (reverse-proxy template)
- `.env.example`
- `.github/workflows/ci.yml`

---

## 10) Seed and Operations

- Seed scaffold: `backend/prisma/seed.ts`
- Add seed data for currencies, tax rates, super admin, default plans.
- Add migration strategy (`prisma migrate deploy` in CI/CD).

---

## Security & Compliance (SOC2-ready direction)

- Organization-scoped RBAC + feature gating
- Audit and activity logs for sensitive actions
- Signed URLs and encrypted document metadata
- API keys for future integrations
- Secure webhook validation + replay protection

---

## Local Run (after package setup)

```bash
cp .env.example .env
docker compose up -d
```

Then access:
- API: `http://localhost:3000/api/v1`
- Swagger: `http://localhost:3000/api/docs`
- Health: `http://localhost:3000/api/v1/health`

