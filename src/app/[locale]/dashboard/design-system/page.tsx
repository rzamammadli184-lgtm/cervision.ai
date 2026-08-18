"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { 
  Palette, 
  Type, 
  MousePointerClick, 
  Layers, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  AlertOctagon, 
  Info, 
  Sliders, 
  Sparkles,
  Bot,
  Database,
  ArrowRight,
  Plus,
  Trash2,
  Lock
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { getAdminI18n, AdminLocale } from "@/lib/admin-i18n";
import { designTokens } from "@/lib/design-tokens";

export default function DesignSystemPage() {
  const params = useParams();
  const locale = ((params?.locale as string) || "az") as AdminLocale;
  const t = getAdminI18n(locale);

  const [activeTab, setActiveTab] = useState<"TYPOGRAPHY" | "COLORS" | "BUTTONS" | "FORMS" | "AI_UI">("TYPOGRAPHY");

  return (
    <div className="space-y-8 font-sans">
      
      {/* ═══════════ HEADER ═══════════ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#27292d]">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
            <Palette className="w-6 h-6 text-[#ff6b00]" />
            {locale === "az" ? "Dizayn Mühəndisliyi Sistemi & Tokenlər" : "Design Engineering System & Tokens"}
          </h1>
          <p className="text-xs text-[#a1a1aa] mt-0.5">
            {locale === "az"
              ? "Cervision platformasının vahid Poppins tipoqrafiyası, neytral qatları və komponent spesifikasiyaları."
              : "Cervision platform's unified Poppins typography, neutral surface tokens, and component specifications."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-lg bg-[#141517] border border-[#27292d] text-xs font-mono text-white">
            Primary Font: <strong className="text-[#ff6b00]">Poppins</strong>
          </span>
        </div>
      </div>

      {/* ═══════════ NAVIGATION TABS ═══════════ */}
      <div className="flex items-center gap-2 border-b border-[#27292d] pb-2 overflow-x-auto">
        {[
          { id: "TYPOGRAPHY", label: locale === "az" ? "Tipoqrafiya (Poppins)" : "Typography (Poppins)", icon: Type },
          { id: "COLORS", label: locale === "az" ? "Rəng Tokenləri" : "Color Tokens", icon: Palette },
          { id: "BUTTONS", label: locale === "az" ? "Düymələr & Hədəflər" : "Buttons & Targets", icon: MousePointerClick },
          { id: "FORMS", label: locale === "az" ? "Form İdarəediciləri" : "Form Controls", icon: Sliders },
          { id: "AI_UI", label: locale === "az" ? "AI İnterfeys Qatı" : "AI UI Layer", icon: Bot },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                isActive
                  ? "bg-[#222428] text-white border border-[#3b3e45]"
                  : "text-[#71717a] hover:text-white hover:bg-[#141517]"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#ff6b00]" : ""}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ═══════════ TAB 1: TYPOGRAPHY (POPPINS MANDATE) ═══════════ */}
      {activeTab === "TYPOGRAPHY" && (
        <FadeIn className="space-y-6">
          <div className="p-6 rounded-xl bg-[#141517] border border-[#27292d] space-y-4">
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              {locale === "az" ? "Poppins Tipoqrafiya İyerarxiyası" : "Poppins Type Scale & Weights"}
            </h3>
            
            <div className="space-y-4 divide-y divide-[#27292d] text-xs">
              <div className="pt-3 space-y-1">
                <span className="text-[10px] text-[#71717a] font-mono block">Display Title (Bold 700 / -0.03em)</span>
                <p className="text-4xl font-bold text-white tracking-tight">
                  Engineering Systems That Create Measurable Advantage.
                </p>
              </div>

              <div className="pt-3 space-y-1">
                <span className="text-[10px] text-[#71717a] font-mono block">Page Heading (Bold 700 / -0.025em)</span>
                <p className="text-2xl font-bold text-white">
                  Müəssisə İcmalı və Əməliyyat Mərkəzi
                </p>
              </div>

              <div className="pt-3 space-y-1">
                <span className="text-[10px] text-[#71717a] font-mono block">Section Title (SemiBold 600 / -0.015em)</span>
                <p className="text-lg font-semibold text-white">
                  2X Team Kampaniyası — Q3 Yüksəliş İzlənməsi
                </p>
              </div>

              <div className="pt-3 space-y-1">
                <span className="text-[10px] text-[#71717a] font-mono block">Body Regular (Regular 400 / 1.5 line-height)</span>
                <p className="text-sm text-[#a1a1aa] leading-relaxed max-w-2xl">
                  {locale === "az"
                    ? "Cervision platforması müəssisə əməliyyatlarını, kampaniyaları və təhlükəsiz süni intellekt axınlarını vahid operativ mühitdə birləşdirir."
                    : "The Cervision platform unifies enterprise operations, team campaigns, and zero-trust AI pipelines within a single operational command center."}
                </p>
              </div>

              <div className="pt-3 space-y-1">
                <span className="text-[10px] text-[#71717a] font-mono block">Tabular Numerals & Monospace Data</span>
                <p className="text-base font-mono font-bold text-[#ff6b00]">
                  57 / 60 points (95.0% velocity) • P95 Latency: 18ms • Cost: $0.0056/req
                </p>
              </div>
            </div>
          </div>

          {/* Azerbaijani Glyph Rendering Test */}
          <div className="p-6 rounded-xl bg-[#141517] border border-[#27292d] space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                Azərbaycan Əlifbası Qlif Testi (Poppins Latin-Ext QA)
              </h3>
              <span className="px-2 py-0.5 rounded bg-[#10b981]/10 text-[#10b981] text-[10px] font-mono font-bold">
                100% GLYPH COMPATIBLE
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-medium">
              {[
                { word: "Azərbaycanca", glyph: "ə, c" },
                { word: "İstifadəçilər", glyph: "İ, ç" },
                { word: "Təhlükəsizlik", glyph: "ə, ü" },
                { word: "Tənzimləmələr", glyph: "ə" },
                { word: "İnteqrasiyalar", glyph: "İ, q" },
                { word: "İcazələr", glyph: "İ, c, ə" },
                { word: "Əməliyyatlar", glyph: "Ə, ə" },
                { word: "Müşahidə", glyph: "ü, ş, ə" },
              ].map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-[#1a1b1e] border border-[#27292d] flex items-center justify-between">
                  <span className="text-white font-semibold text-sm">{item.word}</span>
                  <span className="text-[10px] text-[#71717a] font-mono bg-[#101113] px-1.5 py-0.5 rounded">
                    {item.glyph}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      )}

      {/* ═══════════ TAB 2: COLOR TOKENS ═══════════ */}
      {activeTab === "COLORS" && (
        <FadeIn className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Neutral Surfaces */}
            <div className="p-6 rounded-xl bg-[#141517] border border-[#27292d] space-y-4">
              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                Neytral Qaranlıq Qatlar (Surfaces)
              </h3>
              <div className="space-y-2 text-xs font-mono">
                {[
                  { name: "Background (Canvas)", hex: "#0c0d0e", color: "bg-[#0c0d0e]" },
                  { name: "Surface (Component/Sidebar)", hex: "#141517", color: "bg-[#141517]" },
                  { name: "Surface Elevated (Cards)", hex: "#1a1b1e", color: "bg-[#1a1b1e]" },
                  { name: "Surface Hover", hex: "#222428", color: "bg-[#222428]" },
                  { name: "Border Subdued", hex: "#27292d", color: "bg-[#27292d]" },
                ].map((s) => (
                  <div key={s.name} className="p-3 rounded-lg bg-[#1a1b1e] border border-[#27292d] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded border border-white/20 ${s.color}`} />
                      <span className="text-white">{s.name}</span>
                    </div>
                    <span className="text-[#71717a]">{s.hex}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Brand Action & Semantic Colors */}
            <div className="p-6 rounded-xl bg-[#141517] border border-[#27292d] space-y-4">
              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                Brand Action & Semantik Rənglər
              </h3>
              <div className="space-y-2 text-xs font-mono">
                {[
                  { name: "Brand Primary (Action)", hex: "#ff6b00", color: "bg-[#ff6b00]" },
                  { name: "Semantic Success", hex: "#10b981", color: "bg-[#10b981]" },
                  { name: "Semantic Warning", hex: "#f59e0b", color: "bg-[#f59e0b]" },
                  { name: "Semantic Error / Danger", hex: "#ef4444", color: "bg-[#ef4444]" },
                  { name: "Semantic Info", hex: "#3b82f6", color: "bg-[#3b82f6]" },
                ].map((s) => (
                  <div key={s.name} className="p-3 rounded-lg bg-[#1a1b1e] border border-[#27292d] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded ${s.color}`} />
                      <span className="text-white">{s.name}</span>
                    </div>
                    <span className="text-[#71717a]">{s.hex}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </FadeIn>
      )}

      {/* ═══════════ TAB 3: BUTTONS & TARGETS ═══════════ */}
      {activeTab === "BUTTONS" && (
        <FadeIn className="space-y-6">
          <div className="p-6 rounded-xl bg-[#141517] border border-[#27292d] space-y-5">
            <div>
              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                Düymə İyerarxiyası (Button Hierarchy Matrix)
              </h3>
              <p className="text-xs text-[#a1a1aa] mt-1">
                Minimum 44px interaktiv toxunuş hədəfi standartına uyğunlaşdırılmışdır.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Primary Action Button */}
              <button className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#ff6b00] hover:bg-[#ea580c] text-black font-bold text-xs transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" />
                <span>Primary Action</span>
              </button>

              {/* Secondary Button */}
              <button className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1a1b1e] hover:bg-[#222428] border border-[#27292d] text-white font-semibold text-xs transition-colors">
                Secondary Action
              </button>

              {/* Tertiary / Ghost */}
              <button className="min-h-[44px] px-4 py-2.5 rounded-lg text-[#a1a1aa] hover:text-white hover:bg-[#1a1b1e] text-xs font-semibold transition-colors">
                Tertiary Action
              </button>

              {/* Destructive Button */}
              <button className="min-h-[44px] px-4 py-2.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 font-semibold text-xs transition-colors flex items-center gap-1.5">
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Resource</span>
              </button>

              {/* Disabled State */}
              <button disabled className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1a1b1e] border border-[#27292d] text-[#71717a] text-xs font-semibold cursor-not-allowed opacity-50">
                Disabled State
              </button>
            </div>
          </div>
        </FadeIn>
      )}

      {/* ═══════════ TAB 4: FORM CONTROLS ═══════════ */}
      {activeTab === "FORMS" && (
        <FadeIn className="space-y-6">
          <div className="p-6 rounded-xl bg-[#141517] border border-[#27292d] space-y-4 max-w-xl">
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              Form Elementləri & Validasiya
            </h3>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-[#a1a1aa] block font-mono">Təşkilat Adı *</label>
                <input
                  type="text"
                  defaultValue="Cervision Global Baku HQ"
                  className="w-full px-3 py-2.5 rounded-lg bg-[#1a1b1e] border border-[#27292d] text-white focus:outline-none focus:border-[#ff6b00]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#a1a1aa] block font-mono">Mühit Seçimi</label>
                <select className="w-full px-3 py-2.5 rounded-lg bg-[#1a1b1e] border border-[#27292d] text-white focus:outline-none focus:border-[#ff6b00]">
                  <option>Production (İstehsalat)</option>
                  <option>Staging (Sınaq)</option>
                  <option>Development (İnkişaf)</option>
                </select>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <input
                  type="checkbox"
                  defaultChecked
                  id="chk_demo"
                  className="rounded border-[#27292d] bg-[#1a1b1e] text-[#ff6b00] focus:ring-0"
                />
                <label htmlFor="chk_demo" className="text-[#f4f4f6]">
                  Strict Multi-Tenant Isolation qaydalarını aktiv saxla
                </label>
              </div>
            </div>
          </div>
        </FadeIn>
      )}

      {/* ═══════════ TAB 5: AI UI LAYER ═══════════ */}
      {activeTab === "AI_UI" && (
        <FadeIn className="space-y-6">
          <div className="p-6 rounded-xl bg-[#141517] border border-[#27292d] space-y-4">
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
              <Bot className="w-4 h-4 text-[#ff6b00]" />
              Strukturlaşdırılmış AI Analiz Şablonu
            </h3>

            <div className="p-4 rounded-xl bg-[#101113] border border-[#27292d] space-y-3 text-xs">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-[#71717a] font-bold">
                  {locale === "az" ? "İCRAÇI XÜLASƏSİ" : "EXECUTIVE SUMMARY"}
                </span>
                <p className="text-white font-medium">
                  2X Team Kampaniyasında 8 məqbul Companion-dan 1-i hədəfə çataraq Ambassador rütbəsinə yüksəlib.
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-[#ff6b00] font-bold">
                  {locale === "az" ? "ƏSAS TAPINTILAR" : "KEY FINDINGS"}
                </span>
                <ul className="space-y-1 text-text-secondary">
                  <li>• Leyla A.: 60/60 bal (Yüksəldi; status = AMBASSADOR).</li>
                  <li>• Elvin H.: 57/60 bal (Hədəfə 3 bal qalıb).</li>
                </ul>
              </div>

              <div className="pt-2 border-t border-[#27292d] flex items-center justify-between text-[11px] font-mono text-[#71717a]">
                <div className="flex items-center gap-1.5">
                  <Database className="w-3 h-3 text-[#3b82f6]" />
                  <span>Sources: CampaignSnapshot: Q3_2026</span>
                </div>
                <span className="text-[#10b981] font-bold">Zero-Trust Verified</span>
              </div>
            </div>
          </div>
        </FadeIn>
      )}

    </div>
  );
}
