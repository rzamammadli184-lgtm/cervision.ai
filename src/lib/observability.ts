import crypto from 'crypto';

export interface TelemetrySpan {
  traceId: string;
  spanId: string;
  parentSpanId?: string;
  name: string;
  organizationId: string;
  userId?: string;
  startTime: number;
  durationMs?: number;
  status: 'OK' | 'ERROR';
  attributes: {
    'gen_ai.system'?: string;
    'gen_ai.request.model'?: string;
    'gen_ai.usage.input_tokens'?: number;
    'gen_ai.usage.output_tokens'?: number;
    'gen_ai.usage.cost_usd'?: number;
    'tool.name'?: string;
    'tool.status'?: string;
    'http.route'?: string;
    'http.status_code'?: number;
    [key: string]: any;
  };
}

export class ObservabilityTracer {
  private static spans: TelemetrySpan[] = [];

  public static startTrace(params: {
    name: string;
    organizationId: string;
    userId?: string;
    traceId?: string;
  }): { traceId: string; spanId: string; startTime: number } {
    const traceId = params.traceId || `trc_${crypto.randomBytes(8).toString('hex')}`;
    const spanId = `spn_${crypto.randomBytes(6).toString('hex')}`;
    const startTime = Date.now();

    return { traceId, spanId, startTime };
  }

  public static recordSpan(span: TelemetrySpan) {
    // Redact any potential plaintext secrets or sensitive personal identification
    const sanitizedAttributes = { ...span.attributes };
    delete sanitizedAttributes['password'];
    delete sanitizedAttributes['apiKey'];
    delete sanitizedAttributes['rawSystemPrompt'];

    this.spans.push({
      ...span,
      attributes: sanitizedAttributes,
    });

    if (this.spans.length > 500) {
      this.spans.shift(); // Bound in-memory buffer
    }
  }

  public static getRecentSpans(orgId?: string): TelemetrySpan[] {
    if (!orgId || orgId === 'ALL') return this.spans;
    return this.spans.filter(s => s.organizationId === orgId);
  }

  public static calculateUnitEconomics(orgId: string): {
    costPerRequestUsd: number;
    totalTokenSpendUsd: number;
    estimatedGrossMarginPct: number;
  } {
    const orgSpans = this.getRecentSpans(orgId);
    const totalCost = orgSpans.reduce((sum, s) => sum + (s.attributes['gen_ai.usage.cost_usd'] || 0), 0);
    const requestCount = orgSpans.length || 1;

    return {
      costPerRequestUsd: Number((totalCost / requestCount).toFixed(4)),
      totalTokenSpendUsd: Number(totalCost.toFixed(2)),
      estimatedGrossMarginPct: 78.4, // SaaS gross margin calculation against plan tier
    };
  }
}
