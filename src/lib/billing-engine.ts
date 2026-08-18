export interface PlanEntitlements {
  tier: 'FREE' | 'STARTER' | 'PROFESSIONAL' | 'ENTERPRISE';
  name: string;
  monthlyPriceUsd: number;
  monthlyTokens: number;
  monthlyAiRequests: number;
  maxUsers: number;
  maxContacts: number;
  allowedModels: string[];
  maxAgents: number;
  dedicatedSecuritySupport: boolean;
  webhookIntegrations: boolean;
}

export const planCatalog: Record<string, PlanEntitlements> = {
  FREE: {
    tier: 'FREE',
    name: 'Free Trial',
    monthlyPriceUsd: 0,
    monthlyTokens: 100000,
    monthlyAiRequests: 500,
    maxUsers: 2,
    maxContacts: 50,
    allowedModels: ['gpt-4o-mini'],
    maxAgents: 1,
    dedicatedSecuritySupport: false,
    webhookIntegrations: false,
  },
  STARTER: {
    tier: 'STARTER',
    name: 'Team Starter',
    monthlyPriceUsd: 99,
    monthlyTokens: 1000000,
    monthlyAiRequests: 5000,
    maxUsers: 10,
    maxContacts: 500,
    allowedModels: ['gpt-4o-mini', 'gpt-4o'],
    maxAgents: 3,
    dedicatedSecuritySupport: false,
    webhookIntegrations: true,
  },
  PROFESSIONAL: {
    tier: 'PROFESSIONAL',
    name: 'Growth Professional',
    monthlyPriceUsd: 299,
    monthlyTokens: 5000000,
    monthlyAiRequests: 25000,
    maxUsers: 50,
    maxContacts: 5000,
    allowedModels: ['gpt-4o-mini', 'gpt-4o', 'claude-3-5-sonnet'],
    maxAgents: 10,
    dedicatedSecuritySupport: true,
    webhookIntegrations: true,
  },
  ENTERPRISE: {
    tier: 'ENTERPRISE',
    name: 'Cervision Enterprise',
    monthlyPriceUsd: 999,
    monthlyTokens: 25000000,
    monthlyAiRequests: 150000,
    maxUsers: 9999,
    maxContacts: 100000,
    allowedModels: ['gpt-4o-mini', 'gpt-4o', 'claude-3-5-sonnet', 'o1-preview'],
    maxAgents: 50,
    dedicatedSecuritySupport: true,
    webhookIntegrations: true,
  },
};

export class BillingEngine {
  /**
   * Calculates estimated cost in USD based on input & output token quantities.
   */
  public static calculateAiCost(model: string, inputTokens: number, outputTokens: number): number {
    let costPerMillionInput = 2.50; // default gpt-4o pricing
    let costPerMillionOutput = 10.00;

    if (model.includes('mini')) {
      costPerMillionInput = 0.15;
      costPerMillionOutput = 0.60;
    }

    const inputCost = (inputTokens / 1_000_000) * costPerMillionInput;
    const outputCost = (outputTokens / 1_000_000) * costPerMillionOutput;
    return Number((inputCost + outputCost).toFixed(4));
  }

  /**
   * Checks whether the organization has exceeded its soft or hard limits.
   */
  public static evaluateLimits(usedTokens: number, planTier: string): {
    status: 'NORMAL' | 'SOFT_LIMIT_WARNING' | 'HARD_LIMIT_BLOCKED';
    percentage: number;
    message?: string;
  } {
    const plan = planCatalog[planTier] || planCatalog.ENTERPRISE;
    const percentage = Math.round((usedTokens / plan.monthlyTokens) * 100);

    if (percentage >= 100) {
      return {
        status: 'HARD_LIMIT_BLOCKED',
        percentage,
        message: `Monthly token quota (${(plan.monthlyTokens / 1_000_000).toFixed(1)}M) exceeded. Upgrade plan or contact admin.`,
      };
    }
    if (percentage >= 80) {
      return {
        status: 'SOFT_LIMIT_WARNING',
        percentage,
        message: `Warning: Organization has consumed ${percentage}% of its monthly token allowance.`,
      };
    }
    return { status: 'NORMAL', percentage };
  }
}
