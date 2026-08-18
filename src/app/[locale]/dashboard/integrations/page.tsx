"use client";

import { useState } from "react";
import { 
  Network, 
  Key, 
  Webhook, 
  CheckCircle2, 
  Plus, 
  Copy, 
  Check, 
  RefreshCw, 
  ExternalLink, 
  ShieldCheck, 
  Trash2,
  Lock
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { motion } from "framer-motion";

interface ApiKeyItem {
  id: string;
  label: string;
  prefix: string;
  scopes: string[];
  status: "ACTIVE" | "REVOKED";
  created: string;
  lastUsed: string;
}

const initialKeys: ApiKeyItem[] = [
  { id: "k1", label: "Production Backend Service", prefix: "crv_live_9f82...", scopes: ["read:contacts", "write:campaigns", "execute:tools"], status: "ACTIVE", created: "2026-08-01", lastUsed: "2 mins ago" },
  { id: "k2", label: "Analytics Pipeline Read-Only", prefix: "crv_live_4a11...", scopes: ["read:analytics", "read:documents"], status: "ACTIVE", created: "2026-08-10", lastUsed: "1 hour ago" },
];

const integrations = [
  { name: "HubSpot CRM", type: "CRM System", status: "CONNECTED", lastSync: "15 min ago", icon: "🟧" },
  { name: "Stripe Enterprise", type: "Billing & Invoicing", status: "CONNECTED", lastSync: "1 hour ago", icon: "🟪" },
  { name: "Slack Alerts", type: "Incident Notifications", status: "CONNECTED", lastSync: "Real-time", icon: "🟩" },
  { name: "OpenAI Dedicated Endpoint", type: "AI Gateway", status: "CONNECTED", lastSync: "Latency 95ms", icon: "⚡" },
];

export default function IntegrationsPage() {
  const [activeTab, setActiveTab] = useState<"INTEGRATIONS" | "API_KEYS" | "WEBHOOKS">("INTEGRATIONS");
  const [keys, setKeys] = useState<ApiKeyItem[]>(initialKeys);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Network className="w-8 h-8 text-brand" />
            Integrations & API Platform
          </h1>
          <p className="text-text-secondary mt-1">
            Connect external CRM, payment, and webhook systems via secure scoped APIs and HMAC-signed events.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(["INTEGRATIONS", "API_KEYS", "WEBHOOKS"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab ? "bg-white text-black" : "bg-white/5 text-text-secondary hover:text-white"
              }`}
            >
              {tab.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Connected Integrations */}
      {activeTab === "INTEGRATIONS" && (
        <StaggerContainer className="grid md:grid-cols-2 gap-6">
          {integrations.map((item, idx) => (
            <StaggerItem key={idx}>
              <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <span className="text-3xl p-3 bg-white/5 rounded-2xl border border-white/10">{item.icon}</span>
                  <div>
                    <h3 className="font-bold text-base text-white">{item.name}</h3>
                    <p className="text-xs text-text-muted mt-0.5">{item.type}</p>
                    <div className="flex items-center gap-2 mt-3 text-xs text-text-secondary">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                      <span className="text-emerald-400 font-semibold">{item.status}</span>
                      <span className="text-text-muted">• Last sync: {item.lastSync}</span>
                    </div>
                  </div>
                </div>

                <button className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-white border border-white/10">
                  Configure
                </button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}

      {/* Tab 2: API Keys */}
      {activeTab === "API_KEYS" && (
        <FadeIn className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-base text-white">Organization API Keys</h3>
              <p className="text-xs text-text-muted">Secret keys are SHA-256 hashed and stored securely with scoped permissions.</p>
            </div>
            <button className="px-4 py-2.5 rounded-xl bg-brand text-black text-xs font-bold hover:bg-brand-light transition-all flex items-center gap-2 glow-brand">
              <Plus className="w-4 h-4" /> Create New API Key
            </button>
          </div>

          <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/5 text-text-muted uppercase text-[10px] tracking-wider bg-white/[0.02]">
                  <th className="text-left py-4 px-6 font-semibold">Key Label</th>
                  <th className="text-left py-4 px-6 font-semibold">Key Prefix</th>
                  <th className="text-left py-4 px-6 font-semibold">Allowed Scopes</th>
                  <th className="text-center py-4 px-4 font-semibold">Status</th>
                  <th className="text-right py-4 px-6 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {keys.map((k) => (
                  <tr key={k.id} className="hover:bg-white/[0.02]">
                    <td className="py-4 px-6 font-bold text-white">{k.label}</td>
                    <td className="py-4 px-6 font-mono text-text-secondary flex items-center gap-2">
                      <span>{k.prefix}</span>
                      <button onClick={() => handleCopy(k.id, k.prefix)} className="text-text-muted hover:text-white">
                        {copiedId === k.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-wrap gap-1">
                        {k.scopes.map((sc, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-white/5 text-text-secondary text-[10px] font-mono">
                            {sc}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400">
                        {k.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button className="text-text-muted hover:text-red-400">Revoke</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      )}

      {/* Tab 3: Webhooks */}
      {activeTab === "WEBHOOKS" && (
        <FadeIn className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-white">Registered Webhook Endpoints</h3>
                <p className="text-xs text-text-muted">Outbound events are dispatched with HMAC-SHA256 signatures in the <code>X-Cervision-Signature</code> header.</p>
              </div>
              <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white">
                Add Endpoint
              </button>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between font-mono text-xs">
              <div>
                <span className="text-brand font-bold">https://api.acme-baku.az/webhooks/cervision</span>
                <div className="flex gap-2 mt-1 text-[10px] text-text-muted">
                  <span>Events: CAMPAIGN_PROMOTION, CONTACT_CREATED</span>
                  <span>• Status: ACTIVE</span>
                </div>
              </div>
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1 font-sans">
                <CheckCircle2 className="w-4 h-4" /> Operational
              </span>
            </div>
          </div>
        </FadeIn>
      )}
    </div>
  );
}
