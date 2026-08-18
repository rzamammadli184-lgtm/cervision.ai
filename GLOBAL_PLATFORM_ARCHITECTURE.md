# CERVISION.AZ — GLOBAL AI PLATFORM FOUNDATION
## Staff & Principal Engineer Architecture Blueprint
**Classification:** Enterprise System Specification  
**Version:** 3.0.0-PROD-FOUNDATION  
**Author:** Principal Platform & AI Security Architect  
**Architecture Pattern:** Modular Monolith with Explicit Domain Contracts & Event-Driven Outbox  

---

## 0. Executive Vision: Platform Over Feature

Cervision is **not** a single SaaS feature. It is an **AI-Native Business Operating Platform** designed to host and launch multiple business products without rewriting core primitives:

```
                               CERVISION ECOSYSTEM
                                        │
        ┌───────────────────────────────┼───────────────────────────────┐
        ▼                               ▼                               ▼
  CONTROL PLANE                    DATA PLANE                        AI PLANE
  • IAM / RBAC / Multi-Tenant      • Transactional DB (Prisma/PG)  • AI Gateway / Control Layer
  • Plans / Entitlements           • Documents & Metadata          • 8-Tier Context Engine
  • Policy & Governance Engine     • Event Outbox / Ledger         • Model Router & Registry
  • Feature Flags / Config         • Vector Indexing Partition     • Scoped Agent Orchestrator
        │                               │                               │
        └───────────────────────────────┼───────────────────────────────┘
                                        ▼
                                PLATFORM SERVICES
        ┌───────────────────────────────┼───────────────────────────────┐
        ▼                               ▼                               ▼
  SECURITY PLATFORM              OBSERVABILITY STACK             DEVELOPER ECOSYSTEM
  • Zero-Trust Input/Output      • Distributed Traces (OTel)     • REST / OpenAPI v1 & v2
  • Scoped Human Approvals       • AI Token & Cost Telemetry     • HMAC Webhooks & Event Bus
  • Automated Red Teaming        • Performance & Health Probes   • TypeScript / Python SDKs
```

---

## 1. Domain-Driven Design (DDD) & Bounded Contexts

To prevent premature microservice fragmentation while ensuring future extraction readiness, Cervision enforces **Domain Ownership Boundaries**. Modules interact exclusively through compiled typed service interfaces, never by querying private database tables directly.

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                   CERVISION DOMAINS                                     │
├───────────────────────┬───────────────────────┬─────────────────────────────────────────┤
│ Domain                │ Owned Entities        │ Inward Service Contract Interface       │
├───────────────────────┼───────────────────────┼─────────────────────────────────────────┤
│ 1. Identity & Tenant  │ User, Org, Member     │ `IdentityService.resolveMembership()`   │
│ 2. Business CRM       │ Contact, Deal, Org    │ `CRMService.queryTenantContacts()`      │
│ 3. Campaigns          │ Campaign, Participant │ `CampaignEngine.updateProgress()`       │
│ 4. AI Gateway         │ Session, ModelConfig  │ `AIControlLayer.generateSecure()`       │
│ 5. Security & Policy  │ Policy, AuditLog, Evt │ `GovernanceEngine.evaluatePolicy()`     │
│ 6. Developer Platform │ ApiKey, Webhook, App  │ `IntegrationEngine.verifyAndDispatch()` │
│ 7. Billing & Saas     │ Subscription, Plan    │ `BillingEngine.evaluateLimits()`        │
└───────────────────────┴───────────────────────┴─────────────────────────────────────────┘
```

---

## 2. Multi-Tenant Isolation as a Zero-Trust Primitive

Tenant isolation is **fail-closed** and enforced across 6 architectural tiers:

1. **Query Boundary (`src/lib/server-utils.ts`):** `withOrganization(orgId, action)` extracts verified session context; every Prisma query enforces `where: { organizationId }`.
2. **Vector / RAG Boundary (`src/lib/governance-engine.ts`):** Search queries apply tenant metadata filters before cosine similarity computation.
3. **AI Context Assembly (`src/lib/context-engine.ts`):** 8-tier context engine strictly bounds retrieved documents to user's tenant ID.
4. **Tool Execution (`src/lib/tool-registry.ts`):** Tool invocations validate `context.organizationId` and RBAC roles before executing handler logic.
5. **Event Bus (`src/lib/integration-engine.ts`):** Events carry `organizationId`; outbox dispatches only to tenant-verified webhook endpoints.
6. **Audit Trail (`AuditLog`):** Every tenant action is immutably logged with actor IP, timestamp, and severity.

---

## 3. The 8-Tier Zero-Trust Context Engine

The model is **never** given unfiltered raw data. Context is structured with explicit trust classifications:

```
[TIER 1: SYSTEM CONTEXT] (TRUSTED_SYSTEM)
  └── Immutable platform instructions, non-disclosure policies, anti-leakage rules.
[TIER 2: APPLICATION CONTEXT] (TRUSTED_SYSTEM)
  └── Active route (/dashboard/campaigns), active entity focus, UI viewport state.
[TIER 3: ORGANIZATION CONTEXT] (TRUSTED_SYSTEM)
  └── Tenant ID (org_cerv_baku), plan tier (ENTERPRISE), daily token budgets.
[TIER 4: USER CONTEXT] (AUTHORIZED_INTERNAL)
  └── User ID (Rashad Z.), active role (OWNER/ADMIN), RBAC permission matrix.
[TIER 5: ENTITY CONTEXT] (AUTHORIZED_INTERNAL)
  └── Selected CRM contact, active opportunity, or campaign participant profile.
[TIER 6: RETRIEVED DATA (RAG)] (UNTRUSTED_EXTERNAL / FILTERED_INTERNAL)
  └── Tenant-filtered document snippets (2X Policy, Architecture Whitepaper).
[TIER 7: TOOL CONTEXT] (AUTHORIZED_INTERNAL)
  └── Zod-validated tool definitions permitted for current user's role.
[TIER 8: CONVERSATION HISTORY] (UNTRUSTED_USER)
  └── Bounded session memory sanitized for prompt injection attacks.
```

---

## 4. Reusable Campaign Platform Engine (2X Team Campaign)

The campaign engine is built as an extensible domain template. The **2X Team Campaign** operates on deterministic invariants:

$$\text{Eligibility} = (\text{status} = \text{COMPANION}) \land (\text{startScore} < 30)$$
$$\text{Promotion Trigger} = (\text{Eligibility} = \text{TRUE}) \land (\text{currentScore} \ge 60)$$

- **Invariant 1:** Baseline snapshot locks at campaign genesis; users with $\text{startScore} \ge 30$ are permanently excluded.
- **Invariant 2:** Promotions update rank ($\text{status} \to \text{AMBASSADOR}$); **zero new users or contacts are created**. Total team size is invariant.
- **Invariant 3:** Composite unique key `@@unique([campaignId, userId])` mathematically blocks duplicate promotions.

---

## 5. Architecture Decision Records (ADRs)

### [ADR-001] Modular Monolith over Early Microservices
- **Context:** Premature microservices introduce distributed transaction latency, deployment complexity, and network partition failures.
- **Decision:** Build as a Modular Monolith in Next.js 16 App Router with strict domain boundaries and an internal Event Bus.
- **Consequence:** Rapid iteration with zero microservice operational overhead; individual domains can be extracted into standalone services in the future via their explicit service contracts.

### [ADR-002] Multi-Tenant Isolation by Row-Level Context Filtering
- **Context:** Database tenancy must prevent cross-tenant leaks while maintaining cost-effective infrastructure.
- **Decision:** Mandate `organizationId` in every Prisma schema table and enforce `withOrganization()` wrappers on all server actions and API routes.

### [ADR-003] Zero-Trust AI Control Layer & Human-in-the-Loop
- **Context:** LLMs are non-deterministic and susceptible to prompt injection, privilege escalation, and hallucinated actions.
- **Decision:** Treat model output as untrusted. High-risk operations (e.g. data mutation, role change) defer to the Human Approval Center (`/dashboard/approvals`).

### [ADR-004] RAG Security Pipeline with 4-Tier Data Classification
- **Context:** Generalized RAG can leak confidential or restricted documents to unauthorized users.
- **Decision:** Tag documents as `PUBLIC`, `INTERNAL`, `CONFIDENTIAL`, or `RESTRICTED`. Restrict vector search access by user role clearance prior to semantic similarity ranking.

### [ADR-005] Event Bus with Outbox & HMAC-SHA256 Webhook Signatures
- **Context:** External systems require reliable, tamper-proof event streaming without coupling to core database transactions.
- **Decision:** Dispatched events are cryptographically signed with HMAC-SHA256 in the `X-Cervision-Signature` header with replay attack protection.

---

## 6. Global Scalability & Cloud Evolution Roadmap

```
Phase 1 (Current): SQLite / In-Memory (Rapid Local & Edge Development)
Phase 2 (Cloud): PostgreSQL + AWS Aurora + pgvector (Managed Scalable Relational & Vector)
Phase 3 (Enterprise Scale): Upstash Redis (Distributed Rate-Limiting) + AWS S3/KMS (Encrypted Docs)
Phase 4 (Global Expansion): Multi-Region Control Plane / Data Plane (EU & MENA Data Residency)
```

---

## 7. Operational Readiness Checklist

- [x] All 14 Enterprise Dashboard suites operational
- [x] Prisma database client generated and seeded with verified test fixtures
- [x] AI Red Teaming test suite passing 100% across 13 threat categories
- [x] Versioned `/api/v1/` endpoints with SHA-256 API key authentication
- [x] Enterprise Health Probe `/api/health` returning sub-50ms status
- [x] Complete developer SDK samples and OpenAPI-compliant event catalogs documented
