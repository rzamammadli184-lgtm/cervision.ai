"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { ShieldCheck, Cpu, Layers, Workflow, Server } from "lucide-react";

export function CredibilityStrip() {
  const pillars = [
    {
      icon: Cpu,
      title: "AI & Neural Systems",
      desc: "Computer vision, 3D segmentation, LLM agents, and custom inference optimization.",
    },
    {
      icon: ShieldCheck,
      title: "Zero-Trust Architecture",
      desc: "Deterministic governance, tenant isolation, and human-in-the-loop signoff gates.",
    },
    {
      icon: Workflow,
      title: "Enterprise Interoperability",
      desc: "DICOM, ISO 20022, Kafka pipelines, and high-throughput OpenAPI contracts.",
    },
    {
      icon: Server,
      title: "On-Prem & Edge Deployments",
      desc: "Air-gapped GPU clusters, Jetson edge devices, and hybrid multi-cloud backbones.",
    },
  ];

  return (
    <FadeIn>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {pillars.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2 hover:border-white/20 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-white">{item.title}</h4>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </FadeIn>
  );
}
