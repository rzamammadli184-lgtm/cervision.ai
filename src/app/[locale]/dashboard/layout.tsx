"use client";

import Link from "next/link";
import { usePathname, useParams, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  ShieldAlert, 
  Target, 
  BarChart3, 
  Settings, 
  Bell, 
  Search, 
  Menu, 
  X, 
  Bot, 
  FileText, 
  FolderKanban, 
  FileCheck2, 
  ExternalLink,
  ChevronDown,
  CreditCard,
  Network,
  Building2,
  FlaskConical,
  ShoppingBag,
  Handshake,
  BrainCircuit,
  Code2,
  ShieldCheck,
  ServerCog,
  Palette,
  Globe,
  Command,
  Check
} from "lucide-react";
import { useState, useEffect } from "react";
import { getAdminI18n, AdminLocale } from "@/lib/admin-i18n";
import { CommandPalette } from "@/components/dashboard/CommandPalette";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { PageTransition } from "@/components/ui/motion";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  const locale = ((params?.locale as string) || "az") as AdminLocale;
  const t = getAdminI18n(locale);

  // Global Keyboard listener for Command Palette (⌘K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLanguageSwitch = (targetLocale: AdminLocale) => {
    if (targetLocale === locale) {
      setLangMenuOpen(false);
      return;
    }
    // Replace the current locale segment in the URL
    const segments = pathname.split('/');
    if (segments[1] === 'az' || segments[1] === 'en') {
      segments[1] = targetLocale;
    } else {
      segments.splice(1, 0, targetLocale);
    }
    const newPath = segments.join('/') || `/${targetLocale}/dashboard`;
    router.push(newPath);
    setLangMenuOpen(false);
  };

  const navSections = [
    {
      title: t.nav.workspace,
      items: [
        { name: t.nav.overview, href: "/dashboard", icon: LayoutDashboard },
        { name: t.nav.crm, href: "/dashboard/contacts", icon: Users },
        { name: t.nav.opportunities, href: "/dashboard/opportunities", icon: FolderKanban },
        { name: t.nav.documents, href: "/dashboard/documents", icon: FileText },
      ]
    },
    {
      title: t.nav.intelligence,
      items: [
        { name: t.nav.aiAssistant, href: "/dashboard/ai-assistant", icon: Bot },
        { name: t.nav.decisionSupport, href: "/dashboard/decision-support", icon: BrainCircuit },
        { name: t.nav.marketplace, href: "/dashboard/marketplace", icon: ShoppingBag },
        { name: t.nav.agentOrchestration, href: "/dashboard/agents", icon: Bot },
      ]
    },
    {
      title: t.nav.operations,
      items: [
        { name: t.nav.campaigns, href: "/dashboard/campaigns", icon: Target },
        { name: t.nav.approvals, href: "/dashboard/approvals", icon: FileCheck2 },
      ]
    },
    {
      title: t.nav.analytics,
      items: [
        { name: t.nav.analyticsObs, href: "/dashboard/analytics", icon: BarChart3 },
        { name: t.nav.aiLab, href: "/dashboard/ai-lab", icon: FlaskConical },
      ]
    },
    {
      title: t.nav.commercial,
      items: [
        { name: t.nav.partners, href: "/dashboard/partners-portal", icon: Handshake },
        { name: t.nav.developer, href: "/dashboard/developer", icon: Code2 },
        { name: t.nav.billing, href: "/dashboard/billing", icon: CreditCard },
        { name: t.nav.integrations, href: "/dashboard/integrations", icon: Network },
      ]
    },
    {
      title: t.nav.security,
      items: [
        { name: t.nav.trustCenter, href: "/dashboard/trust-center", icon: ShieldCheck },
        { name: t.nav.securityCenter, href: "/dashboard/security", icon: ShieldAlert },
        { name: t.nav.auditLogs, href: "/dashboard/audit", icon: FileCheck2 },
        { name: t.nav.redteam, href: "/dashboard/redteam", icon: ShieldAlert },
      ]
    },
    {
      title: t.nav.administration,
      items: [
        { name: t.nav.adminOps, href: "/dashboard/admin-ops", icon: ServerCog },
        { name: t.nav.designSystem, href: "/dashboard/design-system", icon: Palette },
        { name: t.nav.governance, href: "/dashboard/governance", icon: Building2 },
        { name: t.nav.settings, href: "/dashboard/settings", icon: Settings },
      ]
    }
  ];

  const isItemActive = (href: string) => {
    const fullPath = `/${locale}${href}`;
    if (href === "/dashboard") {
      return pathname === fullPath;
    }
    return pathname.startsWith(fullPath);
  };

  return (
    <div className="flex h-screen bg-[#0c0d0e] overflow-hidden text-[#f4f4f6] font-sans selection:bg-[#ff6b00] selection:text-black">
      <AmbientBackground />
      
      {/* Global Command Palette */}
      <CommandPalette 
        isOpen={commandPaletteOpen} 
        onClose={() => setCommandPaletteOpen(false)} 
        locale={locale} 
      />

      {/* ═══════════ SIDEBAR ═══════════ */}
      <aside className={`fixed lg:static top-0 left-0 z-50 h-full w-64 border-r border-[#27292d] bg-[#141517] flex flex-col transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        
        {/* Header Branding */}
        <div className="p-4 flex items-center justify-between border-b border-[#27292d]">
          <Link href={`/${locale}/dashboard`} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#ff6b00] text-black font-black text-base flex items-center justify-center">
              C
            </div>
            <div>
              <span className="font-bold text-sm text-white tracking-tight block">Cervision<span className="text-[#ff6b00]">.ai</span></span>
              <span className="text-[10px] text-[#71717a] font-mono block">Enterprise Operations</span>
            </div>
          </Link>
          <button className="lg:hidden p-1.5 rounded-lg text-[#71717a] hover:text-white" onClick={() => setSidebarOpen(false)}>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tenant Selector */}
        <div className="p-3 border-b border-[#27292d]">
          <div className="p-2.5 rounded-xl bg-[#1a1b1e] border border-[#27292d] flex items-center justify-between text-xs cursor-pointer hover:border-[#3b3e45] transition-colors">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-6 h-6 rounded-md bg-[#222428] text-white flex items-center justify-center font-bold text-[10px] shrink-0 font-mono">
                HQ
              </div>
              <div className="truncate">
                <span className="font-bold text-white block text-xs truncate">Cervision Baku HQ</span>
                <span className="text-[10px] text-[#10b981] font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                  {t.header.production}
                </span>
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#71717a] shrink-0" />
          </div>
        </div>

        {/* Navigation Section List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-5 scrollbar-thin scrollbar-thumb-white/10">
          {navSections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              <span className="px-2.5 text-[10px] font-mono font-bold tracking-wider text-[#71717a] uppercase">
                {section.title}
              </span>
              <div className="space-y-0.5 pt-1">
                {section.items.map((item) => {
                  const active = isItemActive(item.href);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={`/${locale}${item.href}`}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        active
                          ? "bg-[#222428] text-white font-semibold border border-[#3b3e45]"
                          : "text-[#a1a1aa] hover:text-white hover:bg-[#1a1b1e]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#ff6b00]" : "text-[#71717a]"}`} />
                        <span className="truncate">{item.name}</span>
                      </div>
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00] shrink-0" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Profile Footer */}
        <div className="p-3 border-t border-[#27292d] bg-[#101113]">
          <div className="flex items-center justify-between p-2 rounded-xl bg-[#141517] border border-[#27292d]">
            <div className="flex items-center gap-2.5 truncate">
              <div className="w-7 h-7 rounded-lg bg-[#222428] text-white flex items-center justify-center font-bold text-xs font-mono shrink-0">
                RZ
              </div>
              <div className="truncate">
                <span className="font-bold text-white text-xs block truncate">Rashad Z.</span>
                <span className="text-[10px] text-[#71717a] font-mono block truncate">Organization Owner</span>
              </div>
            </div>
            <Link href={`/${locale}/dashboard/settings`} className="p-1 rounded-lg text-[#71717a] hover:text-white hover:bg-[#1a1b1e]">
              <Settings className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </aside>

      {/* ═══════════ MAIN CONTENT AREA ═══════════ */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* ═══════════ TOP GLOBAL HEADER ═══════════ */}
        <header className="h-14 border-b border-[#27292d] bg-[#141517] px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
          
          <div className="flex items-center gap-3">
            <button 
              className="lg:hidden p-2 rounded-lg text-[#71717a] hover:text-white hover:bg-[#1a1b1e]"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Quick Command Trigger Search */}
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1a1b1e] border border-[#27292d] text-[#71717a] hover:text-[#a1a1aa] hover:border-[#3b3e45] text-xs font-medium transition-colors w-64 sm:w-80 justify-between"
            >
              <div className="flex items-center gap-2 truncate">
                <Search className="w-3.5 h-3.5" />
                <span className="truncate">{t.header.searchPlaceholder}</span>
              </div>
              <kbd className="px-1.5 py-0.5 rounded bg-[#222428] border border-[#3b3e45] text-[10px] font-mono text-[#a1a1aa]">
                {t.header.commandShortcut}
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-3">
            
            {/* AI Gateway Operational Status */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-[#1a1b1e] border border-[#27292d] text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
              <span className="text-[#a1a1aa] text-[11px]">{t.header.aiGatewayOperational}</span>
            </div>

            {/* Language Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1a1b1e] border border-[#27292d] hover:border-[#3b3e45] text-xs font-mono font-bold text-white transition-colors"
                aria-label="Change Language"
              >
                <Globe className="w-3.5 h-3.5 text-[#ff6b00]" />
                <span>{locale.toUpperCase()}</span>
                <ChevronDown className="w-3 h-3 text-[#71717a]" />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-1 w-36 bg-[#1a1b1e] border border-[#27292d] rounded-xl shadow-2xl py-1 z-50 text-xs font-mono animate-fadeIn">
                  <button
                    onClick={() => handleLanguageSwitch("az")}
                    className={`w-full px-3 py-2 text-left flex items-center justify-between hover:bg-[#222428] transition-colors ${
                      locale === "az" ? "text-[#ff6b00] font-bold" : "text-[#a1a1aa]"
                    }`}
                  >
                    <span>Azərbaycan</span>
                    {locale === "az" && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => handleLanguageSwitch("en")}
                    className={`w-full px-3 py-2 text-left flex items-center justify-between hover:bg-[#222428] transition-colors ${
                      locale === "en" ? "text-[#ff6b00] font-bold" : "text-[#a1a1aa]"
                    }`}
                  >
                    <span>English</span>
                    {locale === "en" && <Check className="w-3.5 h-3.5" />}
                  </button>
                </div>
              )}
            </div>

            {/* Notifications Bell */}
            <div className="relative">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 rounded-lg bg-[#1a1b1e] border border-[#27292d] hover:border-[#3b3e45] text-[#71717a] hover:text-white transition-colors relative"
                aria-label={t.header.notifications}
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#ff6b00]" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-[#1a1b1e] border border-[#27292d] rounded-2xl shadow-2xl p-4 z-50 text-xs space-y-3 animate-fadeIn">
                  <div className="flex items-center justify-between pb-2 border-b border-[#27292d]">
                    <span className="font-bold text-white text-xs">{t.header.notifications}</span>
                    <span className="text-[10px] text-[#71717a] font-mono">3 unread</span>
                  </div>
                  <div className="space-y-2 text-[#a1a1aa]">
                    <div className="p-2 rounded-lg bg-[#141517] border border-[#27292d] space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-bold text-[11px]">Human Approval Request</span>
                        <span className="text-[9px] text-[#71717a]">2m ago</span>
                      </div>
                      <p className="text-[11px]">Autonomous Lead Qualifier requested customer tier update.</p>
                    </div>
                    <div className="p-2 rounded-lg bg-[#141517] border border-[#27292d] space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-emerald-400 font-bold text-[11px]">2X Campaign Progress</span>
                        <span className="text-[9px] text-[#71717a]">15m ago</span>
                      </div>
                      <p className="text-[11px]">Elvin H. reached 57/60 points (3 pts to Ambassador).</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Public Site Link */}
            <Link
              href={`/${locale}`}
              target="_blank"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1b1e] border border-[#27292d] hover:border-[#3b3e45] text-xs font-semibold text-[#a1a1aa] hover:text-white transition-colors"
            >
              <span>Public Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </header>

        {/* ═══════════ MAIN CONTENT BODY ═══════════ */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#0c0d0e]">
          <div className="max-w-7xl mx-auto relative z-10">
            <PageTransition>
              {children}
            </PageTransition>
          </div>
        </main>
      </div>
    </div>
  );
}
