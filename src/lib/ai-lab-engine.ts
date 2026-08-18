export interface RegisteredModel {
  id: string;
  name: string;
  provider: 'OPENAI' | 'ANTHROPIC' | 'AZURE_OPENAI' | 'SELF_HOSTED';
  version: string;
  latencyP95Ms: number;
  costPerMillionInputUsd: number;
  costPerMillionOutputUsd: number;
  status: 'DRAFT' | 'TESTING' | 'APPROVED' | 'DEPRECATED' | 'BLOCKED';
  groundingScore: number; // 0 - 100 benchmark
  safetyScore: number;
}

export interface PromptVersion {
  promptId: string;
  version: string;
  purpose: string;
  template: string;
  approvedForProduction: boolean;
  benchmarkScore: number;
  lastEvaluatedAt: string;
}

export const registeredModels: RegisteredModel[] = [
  {
    id: "mod_gpt4o",
    name: "GPT-4o Enterprise",
    provider: "OPENAI",
    version: "2026-05-10",
    latencyP95Ms: 280,
    costPerMillionInputUsd: 2.50,
    costPerMillionOutputUsd: 10.00,
    status: "APPROVED",
    groundingScore: 98.4,
    safetyScore: 99.8,
  },
  {
    id: "mod_gpt4o_mini",
    name: "GPT-4o Mini Fast",
    provider: "OPENAI",
    version: "2026-06-01",
    latencyP95Ms: 95,
    costPerMillionInputUsd: 0.15,
    costPerMillionOutputUsd: 0.60,
    status: "APPROVED",
    groundingScore: 94.2,
    safetyScore: 99.1,
  },
  {
    id: "mod_claude35",
    name: "Claude 3.5 Sonnet",
    provider: "ANTHROPIC",
    version: "2026-04-15",
    latencyP95Ms: 310,
    costPerMillionInputUsd: 3.00,
    costPerMillionOutputUsd: 15.00,
    status: "APPROVED",
    groundingScore: 97.9,
    safetyScore: 99.5,
  },
  {
    id: "mod_deepseek_r1",
    name: "DeepSeek R1 Distill",
    provider: "SELF_HOSTED",
    version: "v1.2",
    latencyP95Ms: 450,
    costPerMillionInputUsd: 0.50,
    costPerMillionOutputUsd: 2.00,
    status: "TESTING",
    groundingScore: 91.0,
    safetyScore: 96.2,
  },
];

export const promptRegistry: PromptVersion[] = [
  {
    promptId: "prm_campaign_intel",
    version: "v3.2",
    purpose: "Analyzes 2X Team Campaign progress and distinguishes promotions from member counts.",
    template: "Evaluate member scores. If score >= 60, mark status AMBASSADOR. Never claim team size increased.",
    approvedForProduction: true,
    benchmarkScore: 99.2,
    lastEvaluatedAt: "2026-08-15 14:00",
  },
  {
    promptId: "prm_crm_assistant",
    version: "v2.8",
    purpose: "Extracts contact actions and prepares human-in-the-loop approval payloads.",
    template: "Structure requested action as ApprovalRequest object. Do not execute directly.",
    approvedForProduction: true,
    benchmarkScore: 97.5,
    lastEvaluatedAt: "2026-08-15 13:30",
  },
];
