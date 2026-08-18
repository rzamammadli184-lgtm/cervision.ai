# CERVISION.AZ — FINAL PLATFORM BLUEPRINT & PRODUCTION GROUNDING
**Document Reference:** CERV-ENG-BLUEPRINT-33  
**Status:** Canonical Living Specification  
**Architecture Classification:** Modular Monolith with Event-Driven Outbox & Zero-Trust AI Plane  
**Target Platform:** Cervision.az Enterprise Platform  

---

## 1. PLATFORM MAP & SYSTEM TOPOLOGY

```
                                      CERVISION PLATFORM CORE
                                                 │
        ┌────────────────────────────────────────┼────────────────────────────────────────┐
        ▼                                        ▼                                        ▼
  CONTROL PLANE                             DATA PLANE                                 AI PLANE
  • Identity & IAM (NextAuth v5)           • Operational DB (Prisma SQLite/PG)       • AI Control Layer / Gateway
  • Tenant Boundary (withOrganization)     • 4-Tier Data Classification              • 8-Tier Context Engine
  • Entitlements & Plan Matrix             • Relational Metadata Repository          • Model Router (gpt-4o & Mini)
  • Policy & Governance Engine             • Event Outbox & Webhook Ledger           • Scoped Agent Orchestrator
  • SRE Operations & Runbooks              • Ingestion Pipeline & Chunker            • Zod-Validated Tool Registry
        │                                        │                                        │
        └────────────────────────────────────────┼────────────────────────────────────────┘
                                                 ▼
                                         PLATFORM SERVICES
        ┌────────────────────────────────────────┼────────────────────────────────────────┐
        ▼                                        ▼                                        ▼
  SECURITY PLATFORM                       OBSERVABILITY STACK                      DEVELOPER PLATFORM
  • Zero-Trust Input/Output Sanitizer     • OpenTelemetry Traces (trace_id)        • Versioned /api/v1/ Endpoints
  • NIST AI RMF 4-Pillar Controls         • P95 Latency & Error Budgets            • HMAC-SHA256 Signed Webhooks
  • Human Approval Center                 • FinOps AI Unit Economics ($0.0056/req) • Scoped API Key Manager
  • Automated Red Teaming Suite           • Health & Liveness Probe (/api/health)  • Official TypeScript/Python SDK
        │                                        │                                        │
        └────────────────────────────────────────┼────────────────────────────────────────┘
                                                 ▼
                                     GLOBAL ECOSYSTEM WORKSPACES
                                 (15 Fully Integrated Dashboards)
```

---

## 2. DOMAIN BOUNDARIES & SERVICE OWNERSHIP MAP

```
┌─────────────────────────┬───────────────────────────────────┬──────────────────────────────────────────┐
│ Domain Bounded Context  │ Owned Database Entities           │ Internal Inward Contract & API Boundary  │
├─────────────────────────┼───────────────────────────────────┼──────────────────────────────────────────┤
│ 1. Identity & Tenant    │ User, Organization, Member        │ IdentityService.resolveMembership()      │
│ 2. Business CRM         │ Contact, Deal, Opportunity        │ CRMService.queryTenantContacts()         │
│ 3. Campaigns Domain     │ Campaign, Participant, Promotion  │ CampaignEngine.updateProgress()          │
│ 4. AI Gateway Plane     │ AISession, ModelRegistry, ToolDef │ AIControlLayer.generateSecureResponse()  │
│ 5. Security & Policy    │ AuditLog, Policy, RiskRegister    │ GovernanceEngine.evaluatePolicy()        │
│ 6. Developer Platform   │ ApiKey, WebhookEndpoint, Events   │ IntegrationEngine.verifyAndDispatch()    │
│ 7. Billing & SaaS       │ Subscription, PlanEntitlements    │ BillingEngine.evaluateLimits()           │
│ 8. Asynchronous Jobs    │ JobPayload, DeadLetterQueue       │ JobQueueEngine.enqueue()                 │
│ 9. AI Skills & Market   │ AISkillDefinition, SkillRegistry  │ SkillEngine.executeSkill()               │
│ 10. Partner Ecosystem   │ EcosystemRelationship, Sharing    │ EcosystemEngine.isResourceAccessible()   │
└─────────────────────────┴───────────────────────────────────┴──────────────────────────────────────────┘
```

---

## 3. DATA MAP & PERSISTENCE TIERS

```
┌───────────────────────┬───────────────────────────────────┬──────────────────────────────────────────┐
│ Data Classification   │ Storage Engine / Technology       │ Ownership & Access Policy                │
├───────────────────────┼───────────────────────────────────┼──────────────────────────────────────────┤
│ 1. Transactional Data │ SQLite (Dev) / PostgreSQL (Prod)  │ Strict row-level organization_id filter. │
│ 2. Document Chunks    │ Vector Index / pgvector (Prod)    │ Pre-filtered by tenant & clearance level │
│ 3. Domain Events      │ Event Outbox & AuditLog Table     │ Append-only, immutable historical log.   │
│ 4. Secrets & Keys     │ Environment Vars + SHA-256 Hashes │ Zero plaintext secrets in database.      │
│ 5. Observability Data │ In-memory buffer / OTel Collector │ Sanitized spans; zero PII / raw prompts. │
└───────────────────────┴───────────────────────────────────┴──────────────────────────────────────────┘
```

---

## 4. END-TO-END REQUEST LIFECYCLE

```
[1] CLIENT REQUEST
     │ (Headers: Session Cookie or x-api-key)
     ▼
[2] IDENTITY & SESSION LAYER (NextAuth v5 / ApiKey Auth)
     │ Resolves: userId, organizationId, roles, permissions.
     ▼
[3] TENANT BOUNDARY CHECK (withOrganization)
     │ Validates active tenant scope. Fails closed on mismatch.
     ▼
[4] CONTEXT ENGINE (8-Tier Context Assembly)
     │ Ingests System, Application, Org, User, Entity, and RAG data.
     ▼
[5] ZERO-TRUST AI CONTROL LAYER (Input Sanitizer & Policy Gate)
     │ Checks for prompt injection, jailbreak attempts, and rate limits.
     ▼
[6] MODEL ROUTER & DISPATCH (gpt-4o or gpt-4o-mini)
     │ Routes by task complexity and privacy classification.
     ▼
[7] TOOL EVALUATION & HUMAN APPROVAL
     │ If Low Risk -> Executes typed tool (search_customer).
     │ If High Risk -> Emits ApprovalRequest to Human Approval Center.
     ▼
[8] DETERMINISTIC BUSINESS ENGINE (e.g. CampaignEngine)
     │ Evaluates 60-point rule; mutates OrganizationMember.status; emits PromotionEvent.
     ▼
[9] DATABASE TRANSACTION & OUTBOX DISPATCH
     │ Atomic commit to SQLite/PostgreSQL + dispatches HMAC-signed webhooks.
     ▼
[10] TELEMETRY SPAN & AUDIT RECORD
     │ Records OpenTelemetry span with trace_id, duration, and token cost.
     ▼
[11] RESPONSE (HTTP 200 with structured JSON)
```

---

## 5. REALITY CHECK: WHAT EXISTS vs WHAT IS NEXT

### ✅ What Exists (100% Implemented & Verified in Codebase)
- **Unified Modular Monolith:** 15 enterprise dashboard workspaces and 9 multi-locale public portals.
- **Strict Multi-Tenant Isolation:** Database, RAG, AI context, tools, and webhooks partition on `organization_id`.
- **Zero-Trust AI Plane:** Model output is untrusted; high-risk mutations require human operator sign-off.
- **2X Campaign Platform Engine:** Start score <30 snapshot locking, 60-point threshold promotion to Ambassador, composite unique promotion constraint, invariant team size.
- **Automated AI Red Teaming:** 13 threat categories (Scenarios A through H) passing 100%.
- **SaaS Billing & AI Economics:** Plan entitlements, monthly token meters, soft/hard budget limits, cost calculator.
- **Developer Platform & SDK Hub:** Versioned `/api/v1/` endpoints, HMAC webhook verification, TypeScript SDK.
- **SRE & Platform Operations Console:** OpenTelemetry tracing, runbooks, architecture fitness functions.

### ⚠️ What Is Partial / Local-First (By Design)
- **Database Engine:** SQLite database currently used for rapid zero-dependency local development and testing. Production requires PostgreSQL + `pgvector`.
- **Vector Search:** In-memory classified mock chunks currently simulate vector cosine ranking.
- **Async Queue:** In-memory queue with DLQ handles background tasks; Redis / BullMQ recommended for multi-worker scale.

### 🚨 What Is Risky & Must NOT Be Changed Casually
- **`@@unique([campaignId, userId])`:** The database-level constraint preventing duplicate campaign promotions.
- **`withOrganization()` Wrapper:** The centralized tenant security boundary enforcing fail-closed isolation.
- **Model Output Non-Authority:** The architectural rule that LLMs can never write directly to the database without compiled TypeScript service validation.

### 🚀 Recommended Engineering Roadmap for Cloud Deployment
1. **Switch Prisma datasource to PostgreSQL on AWS Aurora:** Enable `pgvector` for native semantic vector search.
2. **Deploy Upstash Redis:** Enable distributed multi-region rate-limiting and BullMQ background workers.
3. **Configure AWS S3 with SSE-KMS:** Store large document binaries in encrypted object storage.
4. **Enable Enterprise SAML / Okta SSO:** Connect enterprise corporate directories via NextAuth provider config.

---

## 6. Cervision's Core Competitive Technical Moat

Cervision’s technical advantage does not depend on any single AI model. **Models will change, providers will change, UI will evolve.**

Cervision's enduring value resides in its **Platform Foundation**:
$$\text{Identity} \longrightarrow \text{Data Isolation} \longrightarrow \text{Policy} \longrightarrow \text{AI Control} \longrightarrow \text{Context Engine} \longrightarrow \text{Tools} \longrightarrow \text{Deterministic Workflows} \longrightarrow \text{Audit}$$

This core makes change cheap, security non-negotiable, data ownership absolute, and future product multiplication effortless.
