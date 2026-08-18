import { prisma } from './prisma';
import { logSecurityEvent } from './security-logger';

export interface WorkflowRule {
  ruleId: string;
  name: string;
  trigger: 'CAMPAIGN_PROGRESS_UPDATED' | 'MEMBER_SCORE_REACHED_60' | 'SUSPICIOUS_AI_INPUT' | 'NEW_LEAD_CREATED';
  condition: string;
  action: string;
  requiresHumanApproval: boolean;
  status: 'ACTIVE' | 'PAUSED';
}

export interface ApprovalRequest {
  id: string;
  organizationId: string;
  requesterId: string;
  agentId?: string;
  toolName: string;
  actionSummary: string;
  payload: any;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED';
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

// In-memory persistent approval queue for human-in-the-loop workflows
let approvalQueue: ApprovalRequest[] = [
  {
    id: 'appr_01',
    organizationId: 'org_cerv_baku',
    requesterId: 'user_rashad_z',
    agentId: 'agent_crm_operations',
    toolName: 'update_customer_status',
    actionSummary: 'Upgrade National Medical Center account status to VIP_ENTERPRISE',
    payload: { contactId: 'cnt_1', newStatus: 'VIP_ENTERPRISE' },
    riskLevel: 'MEDIUM',
    status: 'PENDING',
    createdAt: '2026-08-15 14:30',
  },
  {
    id: 'appr_02',
    organizationId: 'org_cerv_baku',
    requesterId: 'system_auto_guard',
    agentId: 'agent_security_watchdog',
    toolName: 'contain_suspicious_session',
    actionSummary: 'Temporarily throttle rate limit for anonymous session after 3 consecutive injection signals',
    payload: { sessionId: 'sess_anon_99', throttleRpm: 2 },
    riskLevel: 'HIGH',
    status: 'PENDING',
    createdAt: '2026-08-15 14:45',
  },
];

export class AutomationEngine {
  public static getApprovalQueue(orgId: string): ApprovalRequest[] {
    return approvalQueue.filter(a => a.organizationId === orgId);
  }

  public static async resolveApproval(params: {
    approvalId: string;
    decision: 'APPROVED' | 'REJECTED';
    resolverUserId: string;
    organizationId: string;
  }) {
    const item = approvalQueue.find(a => a.id === params.approvalId);
    if (!item) throw new Error('Approval request not found.');

    item.status = params.decision;
    item.resolvedAt = new Date().toISOString();
    item.resolvedBy = params.resolverUserId;

    await logSecurityEvent({
      organizationId: params.organizationId,
      userId: params.resolverUserId,
      action: `HUMAN_APPROVAL_${params.decision}`,
      resourceType: 'WORKFLOW_APPROVAL',
      resourceId: params.approvalId,
      severity: item.riskLevel === 'HIGH' ? 'HIGH' : 'INFO',
      metadata: { actionSummary: item.actionSummary, toolName: item.toolName },
    });

    return item;
  }
}
