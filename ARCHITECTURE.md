# Cervision.ai Enterprise Platform Architecture

## 1. High-Level Concept & Trust Flow

```
USER
  ↓
IDENTITY & SESSION (NextAuth v5)
  ↓
ORGANIZATION ISOLATION (withOrganization wrapper)
  ↓
CONTEXT ENGINE (8-Tier Context Assembly)
  ↓
ZERO-TRUST AI CONTROL LAYER (Prompt Validation & Policy Enforcer)
  ↓
LLM / MODEL ROUTER (gpt-4o / gpt-4o-mini)
  ↓
DETERMINISTIC TOOLS & RAG (Zod validation & Audit Ledger)
  ↓
OUTPUT VALIDATION & EXECUTION (Human-in-the-Loop when sensitivity is HIGH)
```

## 2. Core Architectural Pillars

1. **Multi-Tenant Isolation**: Every database query requires a tenant `organization_id`. Cross-tenant data leakage is physically blocked at the ORM/Query layer.
2. **Context Engine (8-Tier Separation)**:
   - System Context (Immutable instructions)
   - Application Context (Active route, page, focus entity)
   - Organization Context (Tenant identity, plan, limits)
   - User Context (Identity, role, permissions)
   - Entity Context (Selected CRM contact, opportunity)
   - Retrieved Context (RAG chunking strictly filtered by `tenant_id`)
   - Tool Context (Permitted tool definitions for role)
   - Conversation History (Bounded session memory)
3. **Deterministic Business Rules**: Core business outcomes (e.g. 2X Campaign promotions) are executed by compiled backend TypeScript services (`CampaignEngine`), never left to raw LLM discretion.
4. **Human Approval Center**: High-sensitivity operations generate pending `ApprovalRequest` objects requiring explicit administrator sign-off.
