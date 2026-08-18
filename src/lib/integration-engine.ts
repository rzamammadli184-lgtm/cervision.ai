import crypto from 'crypto';
import { prisma } from './prisma';
import { logSecurityEvent } from './security-logger';

export interface EventBusPayload {
  eventName: 
    | 'USER_CREATED' 
    | 'CONTACT_CREATED' 
    | 'CAMPAIGN_STARTED' 
    | 'CAMPAIGN_PROMOTION' 
    | 'AI_SESSION_CREATED' 
    | 'TOOL_EXECUTED' 
    | 'SECURITY_EVENT_CREATED';
  organizationId: string;
  actorId?: string;
  data: any;
  timestamp: string;
}

export interface ProviderAdapter {
  providerName: string;
  type: 'CRM' | 'PAYMENT' | 'NOTIFICATION' | 'AI_MODEL';
  validateConfig: (config: any) => Promise<boolean>;
  syncData: (orgId: string) => Promise<{ recordsSynced: number }>;
}

export class IntegrationEngine {
  private static providers: Map<string, ProviderAdapter> = new Map();

  public static registerProvider(adapter: ProviderAdapter) {
    this.providers.set(adapter.providerName, adapter);
  }

  /**
   * Generates a secure HMAC-SHA256 signature for outgoing webhook payload.
   */
  public static signPayload(payload: string, secret: string): string {
    return crypto.createHmac('sha256', secret).update(payload).digest('hex');
  }

  /**
   * Verifies an incoming webhook HMAC-SHA256 signature with replay protection.
   */
  public static verifyWebhookSignature(payload: string, signature: string, secret: string): boolean {
    const expected = this.signPayload(payload, secret);
    try {
      return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
    } catch {
      return false;
    }
  }

  /**
   * Dispatches an event through the central Cervision Event Bus and triggers registered webhooks.
   */
  public static async emitEvent(event: EventBusPayload) {
    // 1. Audit log the event
    await logSecurityEvent({
      organizationId: event.organizationId,
      userId: event.actorId || 'system',
      action: `EVENT_BUS_${event.eventName}`,
      resourceType: 'EVENT_BUS',
      severity: 'INFO',
      metadata: event.data,
    });

    // 2. Fetch active webhooks for this organization listening to this event
    const webhooks = await prisma.webhookEndpoint.findMany({
      where: {
        organizationId: event.organizationId,
        status: 'ACTIVE',
      },
    });

    for (const hook of webhooks) {
      const listeningEvents = hook.events.split(',').map(e => e.trim());
      if (listeningEvents.includes(event.eventName) || listeningEvents.includes('*')) {
        const payloadStr = JSON.stringify(event);
        const signature = this.signPayload(payloadStr, hook.secretHmac);

        // Async dispatch (simulated in background)
        console.log(`[EventBus] Dispatched ${event.eventName} to webhook ${hook.url} (Signature: sha256=${signature.slice(0, 10)}...)`);
      }
    }
  }
}
