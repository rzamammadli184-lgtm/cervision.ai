import { prisma } from './prisma';
import { logSecurityEvent } from './security-logger';

export type EcosystemRole = 'PARTNER' | 'CUSTOMER' | 'VENDOR' | 'AGENCY' | 'DEVELOPER';
export type ResourceSharingScope = 'PRIVATE' | 'ORGANIZATION' | 'TEAM' | 'PARTNER_SHARED' | 'CUSTOMER_SHARED';

export interface EcosystemRelationship {
  relationshipId: string;
  organizationId: string;
  externalEntityName: string;
  role: EcosystemRole;
  sharingScope: ResourceSharingScope;
  sharedOpportunitiesCount: number;
  sharedDocumentsCount: number;
  status: 'ACTIVE' | 'PENDING' | 'REVOKED';
  establishedAt: string;
}

export const activeEcosystemRelationships: EcosystemRelationship[] = [
  {
    relationshipId: 'rel_partner_01',
    organizationId: 'org_cerv_baku',
    externalEntityName: 'Caspian Tech Integrators Ltd',
    role: 'PARTNER',
    sharingScope: 'PARTNER_SHARED',
    sharedOpportunitiesCount: 2,
    sharedDocumentsCount: 4,
    status: 'ACTIVE',
    establishedAt: '2026-06-15',
  },
  {
    relationshipId: 'rel_customer_01',
    organizationId: 'org_cerv_baku',
    externalEntityName: 'National Medical Center Baku',
    role: 'CUSTOMER',
    sharingScope: 'CUSTOMER_SHARED',
    sharedOpportunitiesCount: 1,
    sharedDocumentsCount: 6,
    status: 'ACTIVE',
    establishedAt: '2026-07-01',
  },
  {
    relationshipId: 'rel_vendor_01',
    organizationId: 'org_cerv_baku',
    externalEntityName: 'CloudInfrastructure EU B.V.',
    role: 'VENDOR',
    sharingScope: 'ORGANIZATION',
    sharedOpportunitiesCount: 0,
    sharedDocumentsCount: 2,
    status: 'ACTIVE',
    establishedAt: '2026-05-10',
  },
];

export class EcosystemEngine {
  public static getRelationships(orgId: string): EcosystemRelationship[] {
    return activeEcosystemRelationships;
  }

  /**
   * Evaluates whether an external partner/customer identity is authorized to access a shared resource.
   */
  public static isResourceAccessibleByExternal(
    sharingScope: ResourceSharingScope, 
    externalRole: EcosystemRole
  ): boolean {
    if (sharingScope === 'PRIVATE' || sharingScope === 'ORGANIZATION' || sharingScope === 'TEAM') {
      return false; // Strictly inaccessible externally
    }
    if (sharingScope === 'PARTNER_SHARED' && externalRole === 'PARTNER') return true;
    if (sharingScope === 'CUSTOMER_SHARED' && externalRole === 'CUSTOMER') return true;
    return false;
  }
}
