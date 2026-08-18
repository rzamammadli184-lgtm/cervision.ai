export type DataClassification = 'PUBLIC' | 'INTERNAL' | 'CONFIDENTIAL' | 'RESTRICTED';

export interface GovernancePolicy {
  classification: DataClassification;
  allowedRoles: string[];
  ragIndexingAllowed: boolean;
  externalAiModelAllowed: boolean;
  exportAllowed: boolean;
  retentionDays: number;
}

export const defaultGovernancePolicies: Record<DataClassification, GovernancePolicy> = {
  PUBLIC: {
    classification: 'PUBLIC',
    allowedRoles: ['OWNER', 'ADMIN', 'MANAGER', 'ANALYST', 'MEMBER', 'VIEWER'],
    ragIndexingAllowed: true,
    externalAiModelAllowed: true,
    exportAllowed: true,
    retentionDays: 3650,
  },
  INTERNAL: {
    classification: 'INTERNAL',
    allowedRoles: ['OWNER', 'ADMIN', 'MANAGER', 'ANALYST', 'MEMBER'],
    ragIndexingAllowed: true,
    externalAiModelAllowed: true,
    exportAllowed: true,
    retentionDays: 1825,
  },
  CONFIDENTIAL: {
    classification: 'CONFIDENTIAL',
    allowedRoles: ['OWNER', 'ADMIN', 'MANAGER'],
    ragIndexingAllowed: true,
    externalAiModelAllowed: false, // Requires self-hosted or zero-data-retention enterprise tier
    exportAllowed: false,
    retentionDays: 730,
  },
  RESTRICTED: {
    classification: 'RESTRICTED',
    allowedRoles: ['OWNER', 'ADMIN'],
    ragIndexingAllowed: false, // Strictly prohibited from generalized vector search
    externalAiModelAllowed: false,
    exportAllowed: false,
    retentionDays: 365,
  },
};

export class GovernanceEngine {
  /**
   * Evaluates whether a user role is authorized to access a given data classification.
   */
  public static canAccessClassification(role: string, classification: DataClassification): boolean {
    const policy = defaultGovernancePolicies[classification];
    return policy.allowedRoles.includes(role);
  }

  /**
   * Evaluates whether a document with classification can be sent to external LLMs.
   */
  public static isModelDispatchPermitted(classification: DataClassification): boolean {
    return defaultGovernancePolicies[classification].externalAiModelAllowed;
  }
}
