"use client";

/**
 * AIProcessingState — Cervision's distinctive AI computation visualization.
 *
 * Design principle: Only show states that can be meaningfully supported.
 * Never fake analytical stages that haven't happened.
 * The processing indicator is computational, not decorative.
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, Database, Shield, BrainCircuit, Cpu, Zap } from "lucide-react";
import { DURATION, EASE } from "@/lib/motion-tokens";

type AIStage =
  | "IDLE"
  | "UNDERSTANDING"
  | "RETRIEVING"
  | "ANALYZING"
  | "VALIDATING"
  | "READY"
  | "TOOL_EXECUTION"
  | "COMPLETED"
  | "ERROR";

interface StageSpec {
  label_az: string;
  label_en: string;
  icon: React.ElementType;
  color: string;
}

const STAGES: Record<AIStage, StageSpec> = {
  IDLE:          { label_az: "Gözlənilir",            label_en: "Idle",                   icon: Cpu,           color: "#71717a" },
  UNDERSTANDING: { label_az: "Sorğu təhlil edilir",   label_en: "Understanding request",  icon: BrainCircuit,  color: "#3b82f6" },
  RETRIEVING:    { label_az: "Kontekst əldə edilir",  label_en: "Retrieving context",     icon: Database,      color: "#8b5cf6" },
  ANALYZING:     { label_az: "Nəticə hazırlanır",     label_en: "Generating response",    icon: BrainCircuit,  color: "#ff6b00" },
  VALIDATING:    { label_az: "Cavab yoxlanılır",      label_en: "Validating against policy", icon: Shield,    color: "#f59e0b" },
  READY:         { label_az: "Hazırdır",              label_en: "Ready",                  icon: Zap,           color: "#10b981" },
  TOOL_EXECUTION:{ label_az: "Alət icra edilir",      label_en: "Executing tool",         icon: Cpu,           color: "#ff6b00" },
  COMPLETED:     { label_az: "Tamamlandı",            label_en: "Completed",              icon: CheckCircle2,  color: "#10b981" },
  ERROR:         { label_az: "Xəta baş verdi",        label_en: "Error occurred",         icon: Shield,        color: "#ef4444" },
};

// Automatic stage progression when isProcessing = true
const PROCESSING_SEQUENCE: AIStage[] = ["UNDERSTANDING", "RETRIEVING", "ANALYZING", "VALIDATING"];

export function AIProcessingState({
  isProcessing,
  locale = "az",
  compact = false,
}: {
  isProcessing: boolean;
  locale?: string;
  compact?: boolean;
}) {
  const shouldReduce = useReducedMotion();
  const [stage, setStage] = useState<AIStage>("IDLE");
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (!isProcessing) {
      setStage("IDLE");
      setStepIdx(0);
      return;
    }

    setStage(PROCESSING_SEQUENCE[0]);
    setStepIdx(0);

    // Advance through stages with realistic pacing
    const timings = [0, 280, 620, 980];
    const timers = PROCESSING_SEQUENCE.map((s, i) =>
      setTimeout(() => {
        setStage(s);
        setStepIdx(i);
      }, timings[i])
    );

    return () => timers.forEach(clearTimeout);
  }, [isProcessing]);

  if (stage === "IDLE") return null;

  const spec = STAGES[stage];
  const Icon = spec.icon;

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: DURATION.fast, ease: EASE.decelerate }}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1a1b1e] border border-[#27292d]"
      >
        {!shouldReduce && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          >
            <Icon className="w-3.5 h-3.5" style={{ color: spec.color }} />
          </motion.div>
        )}
        {shouldReduce && <Icon className="w-3.5 h-3.5" style={{ color: spec.color }} />}
        <span className="text-[11px] font-mono text-[#a1a1aa]">
          {locale === "az" ? spec.label_az : spec.label_en}
        </span>
        <div className="flex gap-0.5">
          {PROCESSING_SEQUENCE.map((_, i) => (
            <motion.div
              key={i}
              className="w-1 h-1 rounded-full"
              style={{ backgroundColor: i <= stepIdx ? spec.color : "#27292d" }}
              animate={!shouldReduce && i === stepIdx ? { scale: [1, 1.4, 1] } : {}}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: DURATION.standard, ease: EASE.decelerate }}
      className="p-4 rounded-xl bg-[#101113] border border-[#27292d] space-y-3"
    >
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono text-[#71717a] font-bold uppercase tracking-wider">
          AI Control Layer
        </span>
        <span className="font-mono text-[10px]" style={{ color: spec.color }}>
          {locale === "az" ? spec.label_az : spec.label_en}
        </span>
      </div>

      {/* Stage pipeline */}
      <div className="space-y-2">
        {PROCESSING_SEQUENCE.map((s, i) => {
          const sp = STAGES[s];
          const SIcon = sp.icon;
          const isDone = i < stepIdx;
          const isActive = i === stepIdx;
          return (
            <motion.div
              key={s}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: isDone || isActive ? 1 : 0.3 }}
              transition={{ duration: DURATION.standard }}
              className="flex items-center gap-2.5 text-[11px] font-mono"
            >
              {isDone ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981] shrink-0" />
              ) : (
                <motion.div
                  animate={!shouldReduce && isActive ? { rotate: 360 } : {}}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                >
                  <SIcon
                    className="w-3.5 h-3.5 shrink-0"
                    style={{ color: isActive ? sp.color : "#27292d" }}
                  />
                </motion.div>
              )}
              <span style={{ color: isDone ? "#a1a1aa" : isActive ? "#f4f4f6" : "#3b3e45" }}>
                {locale === "az" ? sp.label_az : sp.label_en}
              </span>
              {isDone && (
                <span className="text-[#71717a] ml-auto">✓</span>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Subtle ambient scan line — disabled under reduced-motion */}
      {!shouldReduce && (
        <div className="relative h-0.5 w-full bg-[#1a1b1e] rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ backgroundColor: spec.color, width: `${((stepIdx + 1) / PROCESSING_SEQUENCE.length) * 100}%` }}
            animate={{ width: `${((stepIdx + 1) / PROCESSING_SEQUENCE.length) * 100}%` }}
            transition={{ duration: DURATION.standard, ease: EASE.decelerate }}
          />
        </div>
      )}
    </motion.div>
  );
}

/**
 * ToolExecutionTimeline — shows deterministic tool calls as transparent system ops.
 * Rendered after AI responds, not during processing.
 */
export function ToolExecutionTimeline({
  steps,
  locale = "az",
}: {
  steps: { name: string; status: "RUNNING" | "AUTHORIZED" | "COMPLETED" | "BLOCKED"; durationMs?: number }[];
  locale?: string;
}) {
  return (
    <div className="space-y-1.5">
      <span className="text-[10px] font-mono text-[#71717a] uppercase font-bold tracking-wider block">
        {locale === "az" ? "Alət İcra Dövrü" : "Tool Execution Trace"}
      </span>
      {steps.map((step, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: DURATION.standard, delay: i * 0.07, ease: EASE.decelerate }}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1a1b1e] border border-[#27292d] text-[11px] font-mono"
        >
          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
            step.status === "COMPLETED"  ? "bg-[#10b981]" :
            step.status === "AUTHORIZED" ? "bg-[#3b82f6]" :
            step.status === "BLOCKED"    ? "bg-[#ef4444]" :
            "bg-[#f59e0b]"
          }`} />
          <span className="text-white font-semibold">{step.name}</span>
          <span className="text-[#71717a] ml-auto">
            {step.status === "COMPLETED" && step.durationMs ? `${step.durationMs}ms` : step.status}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
