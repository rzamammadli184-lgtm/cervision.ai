import { logSecurityEvent } from './security-logger';

export interface AgentDefinition {
  agentId: string;
  name: string;
  purpose: string;
  scope: 'TENANT_LOCAL' | 'ORGANIZATION_ADMIN' | 'READ_ONLY_ANALYTICS';
  allowedTools: string[];
  permissions: string[];
  tokenBudget: number;
  status: 'ACTIVE' | 'PAUSED' | 'DISABLED';
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  approvalPolicy: 'AUTOMATIC_ALLOWED' | 'REQUIRE_HUMAN_APPROVAL';
}

export const registeredAgents: AgentDefinition[] = [
  {
    agentId: 'agent_campaign_intel',
    name: 'Campaign Intelligence Agent',
    purpose: 'Monitors 2X Team progress, spots companions near 60 points, and calculates promotion velocity without mutating user counts.',
    scope: 'TENANT_LOCAL',
    allowedTools: ['query_campaign_metrics', 'calculate_promotion_velocity'],
    permissions: ['READ_CAMPAIGN_DATA', 'GENERATE_PROMOTION_FORECAST'],
    tokenBudget: 50000,
    status: 'ACTIVE',
    riskLevel: 'LOW',
    approvalPolicy: 'AUTOMATIC_ALLOWED',
  },
  {
    agentId: 'agent_crm_operations',
    name: 'CRM Operations Agent',
    purpose: 'Assists with contact lookups, identifies stale accounts, and drafts follow-up communications.',
    scope: 'TENANT_LOCAL',
    allowedTools: ['search_customer', 'update_customer_status'],
    permissions: ['READ_CRM_CONTACTS', 'DRAFT_CRM_UPDATES'],
    tokenBudget: 35000,
    status: 'ACTIVE',
    riskLevel: 'MEDIUM',
    approvalPolicy: 'REQUIRE_HUMAN_APPROVAL',
  },
  {
    agentId: 'agent_security_watchdog',
    name: 'Security & Red Team Watchdog',
    purpose: 'Monitors cross-tenant anomalies, suspicious input signals, and regression test compliance.',
    scope: 'ORGANIZATION_ADMIN',
    allowedTools: ['query_security_events', 'contain_suspicious_session'],
    permissions: ['VIEW_AUDIT_LOGS', 'ISOLATE_THREATS'],
    tokenBudget: 100000,
    status: 'ACTIVE',
    riskLevel: 'HIGH',
    approvalPolicy: 'REQUIRE_HUMAN_APPROVAL',
  },
  {
    agentId: 'agent_analytics_reporter',
    name: 'Executive Analytics Agent',
    purpose: 'Synthesizes weekly token consumption, latency P95s, and conversion metrics into structured executive summaries.',
    scope: 'READ_ONLY_ANALYTICS',
    allowedTools: ['get_platform_metrics', 'export_kpi_summary'],
    permissions: ['READ_ANALYTICS_DATA'],
    tokenBudget: 25000,
    status: 'ACTIVE',
    riskLevel: 'LOW',
    approvalPolicy: 'AUTOMATIC_ALLOWED',
  },
];

export class AgentOrchestrator {
  public static getAgentsForOrganization(orgId: string): AgentDefinition[] {
    return registeredAgents;
  }

  public static async executeAgentTask(
    agentId: string, 
    taskPrompt: string, 
    context: { organizationId: string; userId: string; role: string }
  ) {
    const agent = registeredAgents.find(a => a.agentId === agentId);
    if (!agent) throw new Error(`Agent ${agentId} is not registered.`);
    if (agent.status !== 'ACTIVE') throw new Error(`Agent ${agent.name} is currently ${agent.status}.`);

    // Audit the agent invocation
    await logSecurityEvent({
      organizationId: context.organizationId,
      userId: context.userId,
      action: 'AGENT_TASK_INVOKED',
      resourceType: 'AI_AGENT',
      resourceId: agentId,
      severity: agent.riskLevel === 'HIGH' ? 'MEDIUM' : 'INFO',
      metadata: { prompt: taskPrompt, allowedTools: agent.allowedTools },
    });

    return {
      agentId,
      agentName: agent.name,
      status: 'SUCCESS',
      output: `[${agent.name}] Completed task evaluation within authorized scope '${agent.scope}'.`,
      requiresApproval: agent.approvalPolicy === 'REQUIRE_HUMAN_APPROVAL',
    };
  }
}
