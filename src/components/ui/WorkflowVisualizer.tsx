"use client";

/**
 * WorkflowVisualizer — The primary futuristic visual signature of Cervision.
 *
 * Renders an animated node-edge pipeline:
 *   Trigger → Condition → AI Analysis → Policy → Approval → Action → Completed
 *
 * When a node is "active", a subtle directional signal travels down its outgoing edge.
 * Completed nodes remain static (no looping glow).
 * Respects prefers-reduced-motion.
 */

import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Zap, BrainCircuit, Shield, FileCheck2, Play, Target } from "lucide-react";
import { DURATION, EASE } from "@/lib/motion-tokens";

type NodeStatus = "PENDING" | "ACTIVE" | "COMPLETED" | "BLOCKED";

interface WorkflowNode {
  id: string;
  label_az: string;
  label_en: string;
  icon: React.ElementType;
  status: NodeStatus;
  durationMs?: number;
}

const statusColor: Record<NodeStatus, string> = {
  PENDING:   "#27292d",
  ACTIVE:    "#ff6b00",
  COMPLETED: "#10b981",
  BLOCKED:   "#ef4444",
};

const statusBg: Record<NodeStatus, string> = {
  PENDING:   "#1a1b1e",
  ACTIVE:    "rgba(255,107,0,0.12)",
  COMPLETED: "rgba(16,185,129,0.10)",
  BLOCKED:   "rgba(239,68,68,0.10)",
};

function EdgeSignal({ isActive }: { isActive: boolean }) {
  const shouldReduce = useReducedMotion();
  return (
    <div className="relative flex justify-center my-1" style={{ height: 20 }}>
      {/* Static line */}
      <div className="absolute top-0 bottom-0 w-px bg-[#27292d]" />
      {/* Animated signal dot */}
      {isActive && !shouldReduce && (
        <motion.div
          className="absolute w-1.5 h-1.5 rounded-full bg-[#ff6b00] shadow-sm"
          style={{ top: 0, left: "50%", x: "-50%" }}
          animate={{ top: [0, 18] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: EASE.linear, repeatDelay: 0.4 }}
        />
      )}
    </div>
  );
}

export function WorkflowVisualizer({
  nodes,
  locale = "az",
  title,
}: {
  nodes: WorkflowNode[];
  locale?: string;
  title?: string;
}) {
  const shouldReduce = useReducedMotion();

  return (
    <div className="space-y-2">
      {title && (
        <span className="text-[10px] font-mono text-[#71717a] uppercase font-bold tracking-wider block">
          {title}
        </span>
      )}

      <div className="flex flex-col">
        {nodes.map((node, i) => {
          const Icon = node.icon;
          const color = statusColor[node.status];
          const bg = statusBg[node.status];
          const isLast = i === nodes.length - 1;
          const nextStatus = !isLast ? nodes[i + 1].status : null;
          const edgeActive = node.status === "ACTIVE" || node.status === "COMPLETED";

          return (
            <div key={node.id}>
              <motion.div
                initial={shouldReduce ? {} : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: DURATION.standard, delay: i * 0.06, ease: EASE.decelerate }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg border text-xs font-mono transition-colors"
                style={{ backgroundColor: bg, borderColor: color }}
              >
                <div
                  className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${color}20` }}
                >
                  {node.status === "COMPLETED" ? (
                    <CheckCircle2 className="w-3.5 h-3.5" style={{ color }} />
                  ) : node.status === "ACTIVE" ? (
                    <motion.div
                      animate={!shouldReduce ? { rotate: [0, 360] } : {}}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                    >
                      <Icon className="w-3.5 h-3.5" style={{ color }} />
                    </motion.div>
                  ) : (
                    <Icon className="w-3.5 h-3.5" style={{ color }} />
                  )}
                </div>

                <span className="font-semibold" style={{ color: node.status === "PENDING" ? "#71717a" : "#f4f4f6" }}>
                  {locale === "az" ? node.label_az : node.label_en}
                </span>

                <div className="ml-auto flex items-center gap-2 text-[10px]" style={{ color }}>
                  {node.status === "COMPLETED" && node.durationMs && (
                    <span>{node.durationMs}ms</span>
                  )}
                  <span className="uppercase font-bold">
                    {node.status === "ACTIVE" ? (locale === "az" ? "Aktiv" : "Active") :
                     node.status === "COMPLETED" ? "✓" :
                     node.status === "BLOCKED" ? (locale === "az" ? "Blok" : "Blocked") : ""}
                  </span>
                </div>
              </motion.div>

              {!isLast && <EdgeSignal isActive={edgeActive && nextStatus !== "PENDING"} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Pre-built workflow templates
// ─────────────────────────────────────────────

export function AIWorkflowNodes(activeStep: number): WorkflowNode[] {
  const steps: WorkflowNode[] = [
    { id: "trigger",  label_az: "Tetikləyici",       label_en: "Trigger",          icon: Zap,         status: "PENDING" },
    { id: "context",  label_az: "Kontekst Yüklənir", label_en: "Context Loading",  icon: BrainCircuit,status: "PENDING" },
    { id: "policy",   label_az: "Siyasət Yoxlanması",label_en: "Policy Check",     icon: Shield,      status: "PENDING" },
    { id: "approval", label_az: "İnsan Təsdiqi",     label_en: "Human Approval",   icon: FileCheck2,  status: "PENDING" },
    { id: "action",   label_az: "Əməliyyat",         label_en: "Action",           icon: Target,      status: "PENDING" },
    { id: "complete", label_az: "Tamamlandı",        label_en: "Completed",        icon: CheckCircle2,status: "PENDING" },
  ];

  return steps.map((s, i) => ({
    ...s,
    status: i < activeStep ? "COMPLETED" : i === activeStep ? "ACTIVE" : "PENDING",
    durationMs: i < activeStep ? [62, 148, 38, 2400, 91, 0][i] : undefined,
  }));
}
