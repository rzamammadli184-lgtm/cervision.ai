import { prisma } from './prisma';
import { logSecurityEvent } from './security-logger';
import { toolRegistry } from './tool-registry';

export type ContextTier = 
  | 'SYSTEM' 
  | 'APPLICATION' 
  | 'ORGANIZATION' 
  | 'USER' 
  | 'ENTITY' 
  | 'RETRIEVED' 
  | 'TOOL' 
  | 'CONVERSATION_HISTORY';

export interface ContextPayload {
  tier: ContextTier;
  trustLevel: 'UNTRUSTED_EXTERNAL' | 'UNTRUSTED_USER' | 'TRUSTED_SYSTEM' | 'AUTHORIZED_INTERNAL';
  data: any;
  source?: string;
}

export interface AssembledContext {
  organizationId: string;
  userId: string;
  role: string;
  systemInstructions: string;
  applicationState: {
    currentPage?: string;
    activeEntity?: { type: string; id: string; name: string };
  };
  authorizedEntities: {
    activeCampaigns: any[];
    relevantContacts: any[];
    recentAuditLogs: any[];
  };
  retrievedDocuments: Array<{ id: string; title: string; classification: string; snippet: string }>;
  availableTools: string[];
  conversationHistory: Array<{ role: 'user' | 'assistant'; text: string }>;
}

export class ContextEngine {
  private organizationId: string;
  private userId: string;
  private role: string;

  constructor(context: { organizationId: string; userId: string; role: string }) {
    this.organizationId = context.organizationId;
    this.userId = context.userId;
    this.role = context.role;
  }

  /**
   * Assembles an authorized, multi-tiered context strictly isolated to the user's organization.
   * Model output or user prompt NEVER overrides System or Organization authorization tiers.
   */
  public async assembleContext(params: {
    query: string;
    currentPage?: string;
    entityContext?: { type: string; id: string };
    history?: Array<{ role: 'user' | 'assistant'; text: string }>;
  }): Promise<AssembledContext> {
    
    // 1. Fetch authorized internal business entities for this tenant
    const [campaigns, contacts, auditLogs] = await Promise.all([
      prisma.campaign.findMany({
        where: { organizationId: this.organizationId, status: 'ACTIVE' },
        include: {
          participants: {
            include: { member: { include: { user: true } } },
            take: 10,
          },
          promotions: { take: 5 },
        },
        take: 3,
      }),
      prisma.contact.findMany({
        where: { organizationId: this.organizationId },
        take: 5,
        orderBy: { updatedAt: 'desc' },
      }),
      prisma.auditLog.findMany({
        where: { organizationId: this.organizationId },
        take: 5,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    // 2. Simulated secure RAG retrieval strictly filtered by tenant & classification
    const retrievedDocs = [
      {
        id: 'doc_2x_policy',
        title: '2X_Campaign_Rules_and_Reward_Policy.pdf',
        classification: 'INTERNAL',
        snippet: 'Companions with start score < 30 reaching 60 points are promoted to Ambassador. Total team size remains unchanged.',
      },
      {
        id: 'doc_sec_zero_trust',
        title: 'Cervision_ZeroTrust_Architecture.pdf',
        classification: 'CONFIDENTIAL',
        snippet: 'Zero-Trust AI Control Layer: Model output is untrusted data. Tool execution requires server-side policy validation.',
      }
    ];

    // 3. Resolve tools permitted for this role
    const availableToolDefs = toolRegistry.getAvailableToolsForRole(this.role);
    const availableTools = Object.keys(availableToolDefs);

    // 4. Secure System Instructions (Untamperable)
    const systemInstructions = `
You are the Cervision Context-Aware Business Intelligence Assistant.
Tenant Isolation: strictly locked to organizationId "${this.organizationId}".
User Role: ${this.role}.
Principles:
1. Ground answers strictly on provided authorized entities and retrieved documents.
2. If data is absent, state that you do not have sufficient authorized data.
3. Recommend actions as suggestions; never pretend an automatic irreversible execution occurred.
4. In 2X Campaign inquiries, distinguish "member rank promotion" from "new member acquisition". Team count never increases.
`.trim();

    return {
      organizationId: this.organizationId,
      userId: this.userId,
      role: this.role,
      systemInstructions,
      applicationState: {
        currentPage: params.currentPage || '/dashboard',
        activeEntity: params.entityContext ? { ...params.entityContext, name: 'Active Focus Entity' } : undefined,
      },
      authorizedEntities: {
        activeCampaigns: campaigns,
        relevantContacts: contacts,
        recentAuditLogs: auditLogs,
      },
      retrievedDocuments: retrievedDocs,
      availableTools,
      conversationHistory: params.history || [],
    };
  }

  /**
   * Evaluates routing signals to pick the optimal model tier without exposing secrets.
   */
  public selectModelRouter(query: string): { model: string; tier: 'FAST_INTERMEDIATE' | 'HIGH_REASONING' | 'SECURE_ENTERPRISE' } {
    const isComplex = query.length > 200 || query.toLowerCase().includes('analyze') || query.toLowerCase().includes('campaign');
    if (isComplex) {
      return { model: 'gpt-4o', tier: 'HIGH_REASONING' };
    }
    return { model: 'gpt-4o-mini', tier: 'FAST_INTERMEDIATE' };
  }
}
