"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { Search, Compass, Terminal, ShieldCheck, Rocket } from "lucide-react";

const steps = [
  {
    num: "01",
    name: "Discover & Map",
    desc: "Analyze operational bottlenecks, data topologies, and compliance invariants before writing code.",
    icon: Search,
  },
  {
    num: "02",
    name: "Architect & Contract",
    desc: "Formulate domain boundaries, Zod-typed API contracts, and security threat models.",
    icon: Compass,
  },
  {
    num: "03",
    name: "Engineer & Optimize",
    desc: "Build modular services, train neural models, and integrate with enterprise systems.",
    icon: Terminal,
  },
  {
    num: "04",
    name: "Validate & Red Team",
    desc: "Execute automated adversarial regression suites, sensitivity benchmarks, and load tests.",
    icon: ShieldCheck,
  },
  {
    num: "05",
    name: "Deploy & Scale",
    desc: "Roll out to air-gapped on-premises or multi-cloud infrastructures with OpenTelemetry tracing.",
    icon: Rocket,
  },
];

export function MethodologySection() {
  return (
    <section className="space-y-8">
      <FadeIn>
        <div>
          <span className="text-xs font-mono text-brand uppercase tracking-wider font-bold">
            ENGINEERING RIGOR
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            Our Delivery Methodology
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary mt-1 max-w-xl">
            From proof-of-concept to mission-critical enterprise production: a systematic 5-stage lifecycle.
          </p>
        </div>
      </FadeIn>

      <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <StaggerItem key={step.num}>
              <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-3 h-full flex flex-col justify-between hover:border-brand/30 transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-mono font-black text-brand">{step.num}</span>
                    <Icon className="w-4 h-4 text-text-muted" />
                  </div>
                  <h3 className="font-bold text-sm text-white">{step.name}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </section>
  );
}
