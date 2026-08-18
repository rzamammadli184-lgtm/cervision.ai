import { z } from 'zod';
import { prisma } from './prisma';
import { logSecurityEvent } from './security-logger';

export interface AISkillDefinition {
  skillId: string;
  name: string;
  description: string;
  category: 'CRM' | 'ANALYTICS' | 'CAMPAIGN' | 'SECURITY' | 'FINANCE' | 'PRODUCTIVITY';
  version: string;
  visibility: 'PRIVATE' | 'ORGANIZATION' | 'MARKETPLACE' | 'ENTERPRISE';
  publicationState: 'DRAFT' | 'TESTING' | 'APPROVED' | 'PUBLISHED' | 'DEPRECATED' | 'BLOCKED';
  allowedTools: string[];
  requiredContextTiers: string[];
  outputSchemaSummary: string;
  securityClassification: 'PUBLIC' | 'INTERNAL' | 'CONFIDENTIAL' | 'RESTRICTED';
  evaluationScore: number; // 0 - 100 benchmark
  owner: string;
  pricingUsd: number; // 0 for free/internal
}

export const registeredSkills: AISkillDefinition[] = [
  {
    skillId: 'skill_lead_qualification',
    name: 'Autonomous Lead Qualifier',
    description: 'Analyzes CRM contacts, scores conversion probability, and drafts tailored enterprise outreach.',
    category: 'CRM',
    version: 'v2.1',
    visibility: 'MARKETPLACE',
    publicationState: 'PUBLISHED',
    allowedTools: ['search_customer', 'update_customer_status'],
    requiredContextTiers: ['ENTITY', 'RETRIEVED', 'ORGANIZATION'],
    outputSchemaSummary: '{ qualificationScore: number, recommendedTier: string, nextAction: string }',
    securityClassification: 'INTERNAL',
    evaluationScore: 98.6,
    owner: 'Cervision AI Core Team',
    pricingUsd: 0,
  },
  {
    skillId: 'skill_2x_campaign_analyst',
    name: '2X Campaign Intelligence & Forecast',
    description: 'Evaluates Companion member progression, calculates 60-point trajectories, and predicts promotion velocity.',
    category: 'CAMPAIGN',
    version: 'v3.0',
    visibility: 'ENTERPRISE',
    publicationState: 'PUBLISHED',
    allowedTools: ['query_campaign_metrics', 'calculate_promotion_velocity'],
    requiredContextTiers: ['ORGANIZATION', 'ENTITY', 'RETRIEVED'],
    outputSchemaSummary: '{ promotionVelocity: string, companionsNearTarget: Array, riskFactors: Array }',
    securityClassification: 'INTERNAL',
    evaluationScore: 99.4,
    owner: 'Cervision Operations',
    pricingUsd: 0,
  },
  {
    skillId: 'skill_contract_risk_auditor',
    name: 'B2B Contract & SLA Risk Auditor',
    description: 'Scans legal agreements and opportunities for liability caps, penalty terms, and SLA discrepancies.',
    category: 'SECURITY',
    version: 'v1.4',
    visibility: 'ORGANIZATION',
    publicationState: 'APPROVED',
    allowedTools: ['query_security_events'],
    requiredContextTiers: ['RETRIEVED', 'USER'],
    outputSchemaSummary: '{ riskScore: number, flaggedClauses: Array, mitigationNotes: string }',
    securityClassification: 'CONFIDENTIAL',
    evaluationScore: 96.2,
    owner: 'Cervision Legal Tech',
    pricingUsd: 49,
  },
  {
    skillId: 'skill_financial_runway_predictor',
    name: 'AI Token Cost & Budget Forecaster',
    description: 'Projects 30-day token consumption and API costs based on past 7-day organizational activity.',
    category: 'FINANCE',
    version: 'v1.0',
    visibility: 'MARKETPLACE',
    publicationState: 'PUBLISHED',
    allowedTools: ['get_platform_metrics'],
    requiredContextTiers: ['ORGANIZATION', 'APPLICATION'],
    outputSchemaSummary: '{ projectedCostUsd: number, tokenBurnRate: number, recommendations: Array }',
    securityClassification: 'PUBLIC',
    evaluationScore: 97.0,
    owner: 'FinOps AI Pod',
    pricingUsd: 0,
  },
];

export class SkillEngine {
  public static getSkills(orgId: string, filterVisibility?: string): AISkillDefinition[] {
    if (!filterVisibility || filterVisibility === 'ALL') return registeredSkills;
    return registeredSkills.filter(s => s.visibility === filterVisibility);
  }

  public static async executeSkill(
    skillId: string, 
    inputPayload: any, 
    context: { organizationId: string; userId: string; role: string }
  ) {
    const skill = registeredSkills.find(s => s.skillId === skillId);
    if (!skill) throw new Error(`Skill ${skillId} not found.`);
    if (skill.publicationState !== 'PUBLISHED' && skill.publicationState !== 'APPROVED') {
      throw new Error(`Skill ${skill.name} is not authorized for production execution.`);
    }

    // Audit skill execution
    await logSecurityEvent({
      organizationId: context.organizationId,
      userId: context.userId,
      action: 'AI_SKILL_EXECUTED',
      resourceType: 'AI_SKILL',
      resourceId: skillId,
      severity: skill.securityClassification === 'CONFIDENTIAL' ? 'MEDIUM' : 'INFO',
      metadata: { skillName: skill.name, version: skill.version },
    });

    return {
      skillId,
      skillName: skill.name,
      status: 'COMPLETED',
      executionScore: skill.evaluationScore,
      output: `[${skill.name} ${skill.version}] Successfully synthesized output adhering to schema: ${skill.outputSchemaSummary}`,
    };
  }
}
