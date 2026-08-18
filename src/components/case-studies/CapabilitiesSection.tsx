"use client";

import Link from "next/link";
import { ArrowRight, Brain, Eye, Bot, Database, Shield, Box, Network, Cpu } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

const capabilities = [
  {
    name: "AI Engineering & Models",
    icon: Brain,
    description: "Custom fine-tuning, 3D medical segmentation, quantization, and TensorRT acceleration.",
    href: "/services",
  },
  {
    name: "Autonomous AI Agents",
    icon: Bot,
    description: "Multi-agent supervisors, Zod-typed tool execution, and deterministic human-in-the-loop workflows.",
    href: "/services",
  },
  {
    name: "Edge & Spatial Computing",
    icon: Eye,
    description: "Multi-camera object tracking, sensor fusion, and real-time text-to-3D neural radiance pipelines.",
    href: "/labs",
  },
  {
    name: "High-Throughput Data Infrastructure",
    icon: Database,
    description: "Event-driven microservices, Kafka pipelines, and interoperable government-scale data highways.",
    href: "/services",
  },
  {
    name: "Zero-Trust AI Governance",
    icon: Shield,
    description: "NIST AI RMF compliance, prompt injection defense, and multi-tenant data boundaries.",
    href: "/dashboard/trust-center",
  },
  {
    name: "Digital Transformation & APIs",
    icon: Network,
    description: "OpenAPI contract generation, HMAC-signed webhooks, and automated document intelligence.",
    href: "/services",
  },
];

export function CapabilitiesSection() {
  return (
    <section className="space-y-8">
      <FadeIn>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-brand uppercase tracking-wider font-bold">
              PLATFORM FOUNDATION
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
              Capabilities Behind the Work
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-text-secondary max-w-md">
            Every case study is powered by modular, reusable engineering capabilities developed inside Cervision Labs.
          </p>
        </div>
      </FadeIn>

      <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {capabilities.map((cap, idx) => {
          const Icon = cap.icon;
          return (
            <StaggerItem key={idx}>
              <Link
                href={cap.href}
                className="group block p-6 rounded-2xl glass-panel border border-white/5 hover:border-brand/40 transition-all duration-300 h-full space-y-4 hover:shadow-[0_0_20px_rgba(255,107,0,0.15)]"
              >
                <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center group-hover:bg-brand group-hover:text-black transition-colors">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-bold text-base text-white group-hover:text-brand transition-colors flex items-center justify-between">
                    {cap.name}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </section>
  );
}
