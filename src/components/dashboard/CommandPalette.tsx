"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { 
  Search, 
  LayoutDashboard, 
  Users, 
  FolderKanban, 
  FileText, 
  Bot, 
  BrainCircuit, 
  ShoppingBag, 
  Target, 
  FileCheck2, 
  BarChart3, 
  Network, 
  Code2, 
  CreditCard, 
  ShieldCheck, 
  ServerCog, 
  Settings, 
  Globe, 
  Plus, 
  ArrowRight,
  Command
} from "lucide-react";
import { getAdminI18n } from "@/lib/admin-i18n";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  locale: string;
}

export function CommandPalette({ isOpen, onClose, locale }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const t = getAdminI18n(locale);

  const items = [
    // Navigation items
    { id: "nav_overview", title: t.nav.overview, group: "Navigation", icon: LayoutDashboard, href: `/${locale}/dashboard` },
    { id: "nav_contacts", title: t.nav.crm, group: "Navigation", icon: Users, href: `/${locale}/dashboard/contacts` },
    { id: "nav_opportunities", title: t.nav.opportunities, group: "Navigation", icon: FolderKanban, href: `/${locale}/dashboard/opportunities` },
    { id: "nav_documents", title: t.nav.documents, group: "Navigation", icon: FileText, href: `/${locale}/dashboard/documents` },
    { id: "nav_ai", title: t.nav.aiAssistant, group: "Navigation", icon: Bot, href: `/${locale}/dashboard/ai-assistant` },
    { id: "nav_decision", title: t.nav.decisionSupport, group: "Navigation", icon: BrainCircuit, href: `/${locale}/dashboard/decision-support` },
    { id: "nav_marketplace", title: t.nav.marketplace, group: "Navigation", icon: ShoppingBag, href: `/${locale}/dashboard/marketplace` },
    { id: "nav_campaigns", title: t.nav.campaigns, group: "Navigation", icon: Target, href: `/${locale}/dashboard/campaigns` },
    { id: "nav_approvals", title: t.nav.approvals, group: "Navigation", icon: FileCheck2, href: `/${locale}/dashboard/approvals` },
    { id: "nav_analytics", title: t.nav.analyticsObs, group: "Navigation", icon: BarChart3, href: `/${locale}/dashboard/analytics` },
    { id: "nav_partners", title: t.nav.partners, group: "Navigation", icon: Network, href: `/${locale}/dashboard/partners-portal` },
    { id: "nav_developer", title: t.nav.developer, group: "Navigation", icon: Code2, href: `/${locale}/dashboard/developer` },
    { id: "nav_billing", title: t.nav.billing, group: "Navigation", icon: CreditCard, href: `/${locale}/dashboard/billing` },
    { id: "nav_trust", title: t.nav.trustCenter, group: "Navigation", icon: ShieldCheck, href: `/${locale}/dashboard/trust-center` },
    { id: "nav_sre", title: t.nav.adminOps, group: "Navigation", icon: ServerCog, href: `/${locale}/dashboard/admin-ops` },
    { id: "nav_settings", title: t.nav.settings, group: "Navigation", icon: Settings, href: `/${locale}/dashboard/settings` },
    
    // Quick Actions
    { 
      id: "act_lang_az", 
      title: locale === "az" ? "Dili dəyiş: English" : "Switch Language: Azərbaycan", 
      group: "Actions", 
      icon: Globe, 
      action: () => {
        const targetLocale = locale === "az" ? "en" : "az";
        router.push(`/${targetLocale}/dashboard`);
        onClose();
      }
    },
    { 
      id: "act_campaign_sim", 
      title: locale === "az" ? "2X Kampaniya Simulyasiyasını Başlat" : "Trigger 2X Campaign Evaluation", 
      group: "Actions", 
      icon: Target, 
      href: `/${locale}/dashboard/campaigns` 
    },
  ];

  const filtered = items.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) || 
    item.group.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % (filtered.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filtered.length) % (filtered.length || 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const selected = filtered[selectedIndex];
      if (selected) {
        if (selected.action) {
          selected.action();
        } else if (selected.href) {
          router.push(selected.href);
          onClose();
        }
      }
    } else if (e.key === "Escape") {
      onClose();
    }
  }, [isOpen, filtered, selectedIndex, router, onClose]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-2xl bg-[#141517] border border-[#27292d] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 border-b border-[#27292d] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#71717a]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder={t.header.searchPlaceholder}
            className="w-full bg-transparent border-none text-sm text-[#f4f4f6] placeholder-[#71717a] focus:outline-none"
          />
          <kbd className="px-2 py-1 bg-[#1a1b1e] border border-[#27292d] rounded text-[10px] font-mono text-[#71717a]">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    if (item.action) {
                      item.action();
                    } else if (item.href) {
                      router.push(item.href);
                      onClose();
                    }
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-medium cursor-pointer flex items-center justify-between transition-colors ${
                    isSelected ? "bg-[#222428] text-white" : "text-[#a1a1aa] hover:bg-[#1a1b1e] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${isSelected ? "bg-[#ff6b00] text-black" : "bg-[#1a1b1e] text-[#a1a1aa]"}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-semibold">{item.title}</span>
                  </div>
                  <span className="text-[10px] text-[#71717a] font-mono uppercase tracking-wider">
                    {item.group}
                  </span>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-xs text-[#71717a]">
              {t.common.empty}
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 border-t border-[#27292d] bg-[#101113] flex items-center justify-between text-[11px] font-mono text-[#71717a]">
          <div className="flex items-center gap-3">
            <span><kbd className="text-[#a1a1aa]">↑↓</kbd> Naviqasiya</span>
            <span><kbd className="text-[#a1a1aa]">↵</kbd> Seç</span>
            <span><kbd className="text-[#a1a1aa]">ESC</kbd> Bağla</span>
          </div>
          <span className="text-[#a1a1aa] font-semibold">Cervision OS</span>
        </div>
      </div>
    </div>
  );
}
