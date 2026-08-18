"use client";

import { useState } from "react";
import { FileText, Upload, Database, Shield, Lock, Eye, CheckCircle2, Sparkles } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

interface DocItem {
  id: string;
  name: string;
  size: string;
  classification: "PUBLIC" | "INTERNAL" | "CONFIDENTIAL" | "RESTRICTED";
  chunks: number;
  vectorStatus: "INDEXED" | "EMBEDDING" | "FAILED";
  uploadedAt: string;
}

const docs: DocItem[] = [
  { id: "doc_1", name: "Cervision_Enterprise_Architecture_2026.pdf", size: "4.2 MB", classification: "CONFIDENTIAL", chunks: 142, vectorStatus: "INDEXED", uploadedAt: "2026-08-14" },
  { id: "doc_2", name: "2X_Campaign_Rules_and_Reward_Policy.pdf", size: "1.1 MB", classification: "INTERNAL", chunks: 38, vectorStatus: "INDEXED", uploadedAt: "2026-08-12" },
  { id: "doc_3", name: "Public_Services_and_API_Capabilities.md", size: "340 KB", classification: "PUBLIC", chunks: 19, vectorStatus: "INDEXED", uploadedAt: "2026-08-10" },
  { id: "doc_4", name: "Security_Audit_and_ZeroTrust_Guidelines.pdf", size: "8.7 MB", classification: "RESTRICTED", chunks: 280, vectorStatus: "INDEXED", uploadedAt: "2026-08-08" },
];

const classBadge = {
  PUBLIC: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  INTERNAL: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  CONFIDENTIAL: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  RESTRICTED: "bg-red-500/10 text-red-400 border-red-500/20",
};

export default function KnowledgeDocsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Database className="w-8 h-8 text-brand" />
            Knowledge Base & RAG
          </h1>
          <p className="text-text-secondary mt-1">
            Secure vector embeddings storage with tenant isolation and 4-tier data classification.
          </p>
        </div>

        <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-brand text-black font-semibold hover:bg-brand-light transition-colors text-sm shadow-md">
          <Upload className="w-4 h-4" /> Ingest New Document
        </button>
      </div>

      {/* Ingestion Pipeline Info */}
      <FadeIn>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { step: "01. Scan & Validate", desc: "PII Detection + Antivirus check", icon: Shield },
            { step: "02. Tag & Classify", desc: "PUBLIC / CONFIDENTIAL tagging", icon: Lock },
            { step: "03. Chunk & Embed", desc: "1536-dim OpenAI Vector model", icon: Sparkles },
            { step: "04. Tenant Filter", desc: "Isolated search strictly per org_id", icon: CheckCircle2 },
          ].map((pipeline, i) => (
            <div key={i} className="glass-panel p-5 rounded-xl border border-white/5 space-y-1.5">
              <div className="flex items-center gap-2 text-brand font-bold text-xs">
                <pipeline.icon className="w-4 h-4" />
                <span>{pipeline.step}</span>
              </div>
              <p className="text-xs text-text-secondary">{pipeline.desc}</p>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* Document List Table */}
      <FadeIn delay={0.1}>
        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
          <div className="p-5 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-bold text-sm">Indexed Documents ({docs.length})</h3>
            <span className="text-xs font-mono text-text-muted">Total Chunks: 479</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/5 text-text-muted text-[10px] uppercase tracking-wider bg-white/[0.02]">
                  <th className="text-left py-3.5 px-6 font-semibold">Document Name</th>
                  <th className="text-left py-3.5 px-6 font-semibold">Size</th>
                  <th className="text-left py-3.5 px-6 font-semibold">Classification</th>
                  <th className="text-center py-3.5 px-6 font-semibold">Chunks</th>
                  <th className="text-center py-3.5 px-6 font-semibold">Vector Status</th>
                  <th className="text-right py-3.5 px-6 font-semibold">Uploaded</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {docs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-white/[0.02] transition-colors group cursor-pointer">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-brand shrink-0" />
                        <span className="font-semibold text-white group-hover:text-brand transition-colors truncate max-w-xs sm:max-w-md">
                          {doc.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-text-muted">{doc.size}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${classBadge[doc.classification]}`}>
                        {doc.classification}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center font-mono text-text-secondary">{doc.chunks}</td>
                    <td className="py-4 px-6 text-center">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold text-[10px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {doc.vectorStatus}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right text-text-muted">{doc.uploadedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
