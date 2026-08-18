"use client";

import { useState } from "react";
import { 
  Code2, 
  Terminal, 
  Copy, 
  Check, 
  FileCode, 
  BookOpen, 
  Webhook, 
  KeyRound,
  ExternalLink
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

export default function DeveloperPlatformPage() {
  const [copiedSdk, setCopiedSdk] = useState(false);

  const tsCode = `import { CervisionClient } from '@cervision/sdk';

const client = new CervisionClient({
  apiKey: process.env.CERVISION_API_KEY,
  environment: 'production'
});

// Query authorized contacts under tenant scope
const contacts = await client.crm.listContacts({ limit: 20 });
console.log(\`Retrieved \${contacts.length} contacts\`);

// Execute 2X Team Campaign evaluation
const result = await client.campaigns.evaluateParticipant({
  campaignId: 'c1',
  memberId: 'mem_882',
  newScore: 60
});
console.log(result.promoted ? 'Promoted to Ambassador!' : 'Score updated.');`;

  const copyCode = () => {
    navigator.clipboard?.writeText(tsCode);
    setCopiedSdk(true);
    setTimeout(() => setCopiedSdk(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Code2 className="w-8 h-8 text-brand" />
            Developer Platform & SDK Hub
          </h1>
          <p className="text-text-secondary mt-1">
            Build on Cervision's API platform using official TypeScript & Python SDKs, OpenAPI v3 specs, and webhook catalogs.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-text-secondary">
            API Version: <strong className="text-brand">v1 & v2-beta</strong>
          </span>
        </div>
      </div>

      {/* Quickstart SDK */}
      <FadeIn>
        <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <FileCode className="w-4 h-4 text-brand" />
              <span>TypeScript / Node.js SDK Quickstart</span>
            </div>
            <button 
              onClick={copyCode}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-white border border-white/10"
            >
              {copiedSdk ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedSdk ? "Copied" : "Copy Code"}
            </button>
          </div>

          <pre className="p-4 rounded-xl bg-black/60 border border-white/10 overflow-x-auto text-xs font-mono text-emerald-300 leading-relaxed">
            {tsCode}
          </pre>
        </div>
      </FadeIn>

      {/* Webhook Events Catalog */}
      <FadeIn delay={0.1}>
        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
          <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <Webhook className="w-4 h-4 text-brand" />
              Official Webhook Event Catalog
            </h3>
            <span className="text-xs text-text-muted font-mono">HMAC SHA-256 Verified</span>
          </div>

          <div className="divide-y divide-white/5 text-xs">
            {[
              { event: "campaign.promoted", desc: "Fired when a Companion reaches 60 points and receives rank upgrade to Ambassador.", payload: "{ campaignId, userId, previousRank, newRank: 'AMBASSADOR', promotionScore: 60 }" },
              { event: "contact.created", desc: "Fired when a new customer profile is registered under organization scope.", payload: "{ contactId, firstName, lastName, email, company }" },
              { event: "security.event.blocked", desc: "Fired when a prompt injection anomaly or cross-tenant retrieval is intercepted.", payload: "{ ruleId: 'SEC-AI-01', severity: 'CRITICAL', actorIp }" },
            ].map((e, idx) => (
              <div key={idx} className="p-5 hover:bg-white/[0.02] space-y-2">
                <div className="flex items-center justify-between">
                  <code className="text-brand font-bold text-sm font-mono">{e.event}</code>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-mono">AVAILABLE</span>
                </div>
                <p className="text-text-secondary">{e.desc}</p>
                <code className="block p-2 rounded bg-white/[0.02] border border-white/5 font-mono text-[11px] text-text-muted">
                  {e.payload}
                </code>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
