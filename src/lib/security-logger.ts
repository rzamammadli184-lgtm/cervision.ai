import { prisma } from './prisma';

export async function logSecurityEvent(params: {
  organizationId: string;
  userId: string;
  action: string;
  resourceType: string;
  resourceId?: string;
  metadata?: any;
  severity: 'INFO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}) {
  try {
    await prisma.auditLog.create({
      data: {
        organizationId: params.organizationId,
        userId: params.userId,
        action: params.action,
        resourceType: params.resourceType,
        resourceId: params.resourceId,
        metadata: params.metadata ? JSON.stringify(params.metadata) : null,
        severity: params.severity
      }
    });
  } catch (error) {
    console.error("Failed to log security event", error);
  }
}
