"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { 
  Users, 
  Target, 
  ShieldAlert, 
  Zap, 
  ArrowUpRight, 
  Activity, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem, CountUp, ProgressBar } from "@/components/ui/motion";
import { getAdminI18n, formatAdminNumber, AdminLocale } from "@/lib/admin-i18n";

export default function DashboardOverview() {
  const params = useParams();
  const locale = ((params?.locale as string) || "az") as AdminLocale;
  const t = getAdminI18n(locale);

  const kpis = [
    { 
      label: t.overview.kpiContacts, 
      value: formatAdminNumber(2847, locale), 
      change: "+12.5%", 
      isPositive: true, 
      timeframe: t.overview.vsPrev7d,
      icon: Users 
    },
    { 
      label: t.overview.kpiCampaigns, 
      value: "3", 
      change: "+1", 
      isPositive: true, 
      timeframe: t.overview.vsPrev7d,
      icon: Target 
    },
    { 
      label: t.overview.kpiAiRequests, 
      value: formatAdminNumber(1204, locale), 
      change: "+34.2%", 
      isPositive: true, 
      timeframe: t.overview.vsPrev24h,
      icon: Zap 
    },
    { 
      label: t.overview.kpiSecurityEvents, 
      value: "0 active", 
      change: "-100%", 
      isPositive: true, 
      timeframe: t.overview.vsPrev24h,
      icon: ShieldAlert 
    },
  ];

  const campaignParticipants = [
    { name: "Elvin Huseynli", startScore: 18, currentScore: 57, target: 60, status: "COMPANION" },
    { name: "Leyla Aliyeva", startScore: 24, currentScore: 60, target: 60, status: "AMBASSADOR" },
    { name: "Nadir Karimli", startScore: 12, currentScore: 41, target: 60, status: "COMPANION" },
    { name: "Gunel Rustamova", startScore: 8, currentScore: 22, target: 60, status: "COMPANION" },
  ];

  const operationalFeed = [
    { 
      id: "ev_1", 
      title: locale === "az" ? "2X Q3 Kampaniyası üzrə xal yeniləndi" : "2X Q3 Campaign points recorded",
      actor: "Elvin H. (+3 pts)", 
      time: "2m ago", 
      type: "CAMPAIGN",
      severity: "INFO" 
    },
    { 
      id: "ev_2", 
      title: locale === "az" ? "Ambassador rütbəsinə yüksəliş təsdiqləndi" : "Ambassador rank upgrade confirmed",
      actor: "Leyla A. (60/60 pts)", 
      time: "15m ago", 
      type: "PROMOTION",
      severity: "SUCCESS" 
    },
    { 
      id: "ev_3", 
      title: locale === "az" ? "Zərərli prompt injection bloku" : "Prompt injection anomaly intercepted",
      actor: "Security Engine (Rule SEC-AI-01)", 
      time: "1h ago", 
      type: "SECURITY",
      severity: "WARNING" 
    },
    { 
      id: "ev_4", 
      title: locale === "az" ? "Yeni CRM profili əlavə edildi" : "New CRM contact profile registered",
      actor: "Aydan Mammadova", 
      time: "2h ago", 
      type: "CRM",
      severity: "INFO" 
    },
  ];

  return (
    <div className="space-y-6">
      
      {/* ═══════════ HEADER BAR ═══════════ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#27292d]">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            {t.overview.title}
          </h1>
          <p className="text-xs text-[#a1a1aa] mt-0.5">
            {t.overview.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#141517] border border-[#27292d] text-xs font-mono text-[#a1a1aa]">
            <span className="w-2 h-2 rounded-full bg-[#10b981]" />
            <span>{t.overview.allSystemsOperational}</span>
          </div>
          <span className="text-[11px] text-[#71717a] font-mono">
            {t.common.updatedJustNow}
          </span>
        </div>
      </div>

      {/* ═══════════ LEVEL 1: CRITICAL KPI METRICS ═══════════ */}
      <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <StaggerItem key={idx}>
              <div className="p-5 rounded-xl bg-[#141517] border border-[#27292d] hover:border-[#3b3e45] transition-colors space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#a1a1aa]">{kpi.label}</span>
                  <div className="w-7 h-7 rounded-lg bg-[#1a1b1e] border border-[#27292d] text-[#a1a1aa] flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-black text-white tracking-tight font-mono">
                    <CountUp value={kpi.value} />
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-mono">
                    <span className="text-[#10b981] font-bold flex items-center">
                      <ArrowUpRight className="w-3.5 h-3.5" /> {kpi.change}
                    </span>
                    <span className="text-[#71717a]">{kpi.timeframe}</span>
                  </div>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* ═══════════ LEVEL 2: 2X CAMPAIGN & OPERATIONAL FEED ═══════════ */}
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Left (7 cols): 2X Team Campaign Operational Tracker */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 rounded-xl bg-[#141517] border border-[#27292d] space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#ff6b00]" />
                  <h2 className="text-sm font-bold text-white tracking-tight">
                    {t.overview.campaignTitle}
                  </h2>
                </div>
                <p className="text-xs text-[#a1a1aa] mt-1">
                  {t.overview.campaignSubtitle}
                </p>
              </div>

              <span className="px-2.5 py-0.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981] text-[10px] font-bold font-mono uppercase">
                {t.common.active}
              </span>
            </div>

            {/* Campaign Metrics Strip */}
            <div className="grid grid-cols-3 gap-3 p-3 rounded-lg bg-[#1a1b1e] border border-[#27292d] text-xs font-mono">
              <div>
                <span className="text-[10px] text-[#71717a] uppercase block">{t.overview.eligibleMembers}</span>
                <strong className="text-base text-white font-bold">8 (start &lt; 30)</strong>
              </div>
              <div>
                <span className="text-[10px] text-[#71717a] uppercase block">{t.overview.promotedMembers}</span>
                <strong className="text-base text-[#ff6b00] font-bold">1 / 8</strong>
              </div>
              <div>
                <span className="text-[10px] text-[#71717a] uppercase block">{t.overview.promotionRate}</span>
                <strong className="text-base text-[#10b981] font-bold">12.5%</strong>
              </div>
            </div>

            {/* Participant Progression Rows */}
            <div className="space-y-3 pt-2">
              <span className="text-[11px] font-mono text-[#71717a] uppercase font-bold tracking-wider block">
                {locale === "az" ? "Üzvlərin Fərdi İrəliləyişi" : "Member Trajectory Breakdown"}
              </span>

              {campaignParticipants.map((p, idx) => {
                const pct = Math.min(100, Math.round((p.currentScore / p.target) * 100));
                const isPromoted = p.currentScore >= 60;
                return (
                  <div key={idx} className="p-3 rounded-lg bg-[#1a1b1e] border border-[#27292d] flex items-center justify-between gap-4 text-xs">
                    <div className="w-36 truncate">
                      <strong className="text-white block truncate">{p.name}</strong>
                      <span className="text-[10px] text-[#71717a] font-mono">Start: {p.startScore} pts</span>
                    </div>

                    <div className="flex-1 space-y-1">
                      <ProgressBar
                        percent={pct}
                        delay={idx * 0.1}
                        colorClass={isPromoted ? "bg-[#ff6b00]" : pct >= 80 ? "bg-[#10b981]" : "bg-[#3b82f6]"}
                      />
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#71717a]">
                        <span>{pct}% complete</span>
                        <span>{isPromoted ? t.overview.promotedStatus : `${60 - p.currentScore} ${t.overview.remainingPoints}`}</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono font-bold text-white">{p.currentScore}/60</span>
                      {isPromoted && (
                        <span className="block text-[9px] font-mono text-[#10b981] font-bold uppercase">
                          Ambassador
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex items-center justify-between text-xs border-t border-[#27292d]">
              <span className="text-[11px] text-[#71717a] font-mono">
                {locale === "az" ? "Təkrar yüksəliş bazada unikal kilidlə qadağandır" : "Single promotion guarantee enforced by @@unique key"}
              </span>
              <Link 
                href={`/${locale}/dashboard/campaigns`}
                className="text-[#ff6b00] hover:underline font-bold text-xs flex items-center gap-1"
              >
                <span>{locale === "az" ? "Kampaniyanı Aç" : "Open Campaign Manager"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right (5 cols): Live Operational Feed & Quick Actions */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-xl bg-[#141517] border border-[#27292d] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#ff6b00]" />
                {t.overview.recentActivityTitle}
              </h3>
              <Link 
                href={`/${locale}/dashboard/audit`}
                className="text-[11px] font-mono text-[#a1a1aa] hover:text-white"
              >
                {t.overview.viewAllActivity}
              </Link>
            </div>

            <div className="divide-y divide-[#27292d] text-xs">
              {operationalFeed.map((item) => (
                <div key={item.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-white font-medium">{item.title}</span>
                    <span className="text-[10px] text-[#71717a] font-mono shrink-0">{item.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-[#a1a1aa] font-mono">
                    <span className="px-1.5 py-0.2 rounded bg-[#1a1b1e] border border-[#27292d] text-[10px]">
                      {item.type}
                    </span>
                    <span>{item.actor}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="p-6 rounded-xl bg-[#141517] border border-[#27292d] space-y-3">
            <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wider">
              {t.overview.quickActions}
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link
                href={`/${locale}/dashboard/campaigns`}
                className="p-3 rounded-lg bg-[#1a1b1e] hover:bg-[#222428] border border-[#27292d] text-white font-semibold flex items-center justify-between transition-colors"
              >
                <span>{t.overview.simulateScore}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#71717a]" />
              </Link>
              <Link
                href={`/${locale}/dashboard/approvals`}
                className="p-3 rounded-lg bg-[#1a1b1e] hover:bg-[#222428] border border-[#27292d] text-white font-semibold flex items-center justify-between transition-colors"
              >
                <span>{t.overview.reviewApprovals}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#71717a]" />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
