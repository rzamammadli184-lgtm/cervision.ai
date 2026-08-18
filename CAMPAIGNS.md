# 2X Team Campaign Business Rules & Integrity Specification

## 1. Fundamental Rule: Rank Mutation, NOT User Creation
A 2X Team Campaign promotion **never**:
- Creates a new User record
- Inserts a duplicate contact or referral
- Alters organization ownership
- Increases total team size

It **strictly**:
- Mutates an existing `OrganizationMember.status` from `COMPANION` to `AMBASSADOR`.
- Emits an immutable `PromotionEvent` in the audit ledger.

## 2. Eligibility & Snapshot Locking
- **Eligibility Condition**: `status == "COMPANION" && startScore < 30` at the time of campaign launch.
- **Snapshot Immutability**: If a companion starts with $\ge 30$ points, they are permanently locked out of 2X promotion for that specific campaign.

## 3. Scenarios A through H Formal Verification
- **Scenario A** (Start 29, hits 60) -> Promoted to Ambassador.
- **Scenario B** (Start 30, hits 60) -> Ineligible; no 2X promotion.
- **Scenario C** (Start 35, drops to 25) -> Ineligible based on baseline snapshot.
- **Scenario D** (Start 20, hits 59) -> 1 point short; status remains Companion.
- **Scenario E & G** (Start 20, hits 60, hits 80) -> Exactly one promotion event. Duplicate rejected by database unique constraint `@@unique([campaignId, userId])`.
- **Scenario H** (Unauthorized score modification attempt) -> Denied by server-side policy and logged to Security Center.
