import { NextResponse } from 'next/server';
import { IntegrationEngine } from '@/lib/integration-engine';
import { logSecurityEvent } from '@/lib/security-logger';

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get('x-cervision-signature') || '';
    const secret = process.env.WEBHOOK_SECRET || 'cervision_secret_hmac_2026';

    // Verify HMAC-SHA256 signature
    const isValid = IntegrationEngine.verifyWebhookSignature(rawBody, signature, secret);
    if (!isValid && process.env.NODE_ENV === 'production') {
      return NextResponse.json({ error: 'Invalid HMAC signature' }, { status: 401 });
    }

    const payload = JSON.parse(rawBody);

    await logSecurityEvent({
      organizationId: payload.organizationId || 'org_cerv_baku',
      userId: 'incoming_webhook',
      action: 'INCOMING_WEBHOOK_PROCESSED',
      resourceType: 'WEBHOOK',
      severity: 'INFO',
      metadata: { event: payload.event },
    });

    return NextResponse.json({ received: true, status: 'PROCESSED' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Malformed payload' }, { status: 400 });
  }
}
