export interface AnomalyRecord {
  anomalyId: string;
  metricName: string;
  baselineValue: string;
  observedValue: string;
  deviationPercentage: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  detectedAt: string;
  recommendedAction: string;
}

export interface PredictiveForecast {
  forecastId: string;
  domain: 'CAMPAIGN_PROMOTIONS' | 'CHURN_RISK' | 'TOKEN_COST' | 'LEAD_CONVERSION';
  predictionSummary: string;
  confidenceScore: number; // 0 - 100 statistically grounded
  supportingEvidence: string[];
  suggestedIntervention: string;
  decisionSignOffRequired: boolean;
}

export const activeAnomalies: AnomalyRecord[] = [
  {
    anomalyId: 'anom_01',
    metricName: 'Weekly AI Token Consumption',
    baselineValue: '1.2M tokens/day',
    observedValue: '3.4M tokens/day',
    deviationPercentage: '+183%',
    severity: 'MEDIUM',
    detectedAt: '2026-08-15 10:15',
    recommendedAction: 'Inspect batch ingestion job in Knowledge & Docs module.',
  },
  {
    anomalyId: 'anom_02',
    metricName: '2X Campaign Progression Velocity',
    baselineValue: '3.2 pts/member/week',
    observedValue: '7.8 pts/member/week',
    deviationPercentage: '+143%',
    severity: 'LOW',
    detectedAt: '2026-08-14 18:00',
    recommendedAction: 'Positive surge: Review top contributors for potential early Ambassador milestones.',
  },
];

export const activeForecasts: PredictiveForecast[] = [
  {
    forecastId: 'fc_2x_q3',
    domain: 'CAMPAIGN_PROMOTIONS',
    predictionSummary: 'Projected 4 additional Companions will hit 60 points before Q3 conclusion (Target: 5 total promotions, 62.5% rate).',
    confidenceScore: 92.4,
    supportingEvidence: [
      'Elvin H. current: 57/60 (3 pts needed; avg 2.1 pts/day)',
      'Nadir K. current: 41/60 (19 pts needed; avg 1.8 pts/day)',
      'Historical velocity curve from Q2 sprint',
    ],
    suggestedIntervention: 'Conduct 1-on-1 coaching for Gunel R. (30/60) to increase qualification probability.',
    decisionSignOffRequired: false,
  },
  {
    forecastId: 'fc_token_budget',
    domain: 'TOKEN_COST',
    predictionSummary: 'Projected monthly token spend: $68.40 (Budget: $100.00). Organization will stay within 68% of allowance.',
    confidenceScore: 96.1,
    supportingEvidence: ['8.42M tokens used in 15 days', 'Steady run-rate of 560k tokens/day'],
    suggestedIntervention: 'No throttling required. Budget limits remain optimal.',
    decisionSignOffRequired: false,
  },
];

export class PredictiveEngine {
  public static getAnomalies(orgId: string): AnomalyRecord[] {
    return activeAnomalies;
  }

  public static getForecasts(orgId: string): PredictiveForecast[] {
    return activeForecasts;
  }
}
