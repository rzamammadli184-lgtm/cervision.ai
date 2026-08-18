export type AdminLocale = 'az' | 'en';

export interface AdminDictionary {
  nav: {
    workspace: string;
    intelligence: string;
    operations: string;
    analytics: string;
    commercial: string;
    security: string;
    administration: string;
    overview: string;
    crm: string;
    opportunities: string;
    documents: string;
    aiAssistant: string;
    decisionSupport: string;
    marketplace: string;
    agentOrchestration: string;
    approvals: string;
    campaigns: string;
    analyticsObs: string;
    aiLab: string;
    partners: string;
    developer: string;
    billing: string;
    integrations: string;
    governance: string;
    trustCenter: string;
    redteam: string;
    auditLogs: string;
    securityCenter: string;
    adminOps: string;
    designSystem: string;
    settings: string;
  };
  header: {
    searchPlaceholder: string;
    commandShortcut: string;
    aiGatewayOperational: string;
    notifications: string;
    help: string;
    profile: string;
    environment: string;
    switchWorkspace: string;
    production: string;
    staging: string;
    development: string;
  };
  overview: {
    title: string;
    subtitle: string;
    systemHealth: string;
    allSystemsOperational: string;
    kpiContacts: string;
    kpiCampaigns: string;
    kpiAiRequests: string;
    kpiSecurityEvents: string;
    vsPrev24h: string;
    vsPrev7d: string;
    campaignTitle: string;
    campaignSubtitle: string;
    eligibleMembers: string;
    promotedMembers: string;
    promotionRate: string;
    remainingPoints: string;
    promotedStatus: string;
    activeStatus: string;
    recentActivityTitle: string;
    viewAllActivity: string;
    quickActions: string;
    simulateScore: string;
    reviewApprovals: string;
    exportReport: string;
  };
  common: {
    search: string;
    filter: string;
    status: string;
    actions: string;
    save: string;
    cancel: string;
    delete: string;
    approve: string;
    reject: string;
    loading: string;
    empty: string;
    viewDetails: string;
    updatedJustNow: string;
    updatedMinutesAgo: (min: number) => string;
    verified: string;
    benchmark: string;
    anonymized: string;
    active: string;
    pending: string;
    completed: string;
    critical: string;
    high: string;
    medium: string;
    low: string;
  };
}

export const ADMIN_TRANSLATIONS: Record<AdminLocale, AdminDictionary> = {
  az: {
    nav: {
      workspace: "İŞ SAHƏSİ",
      intelligence: "SÜNİ İNTELLEKT",
      operations: "ƏMƏLİYYATLAR",
      analytics: "ANALİTİKA VƏ HESABAT",
      commercial: "TƏRƏFDAŞLIQ VƏ API",
      security: "TƏHLÜKƏSİZLİK VƏ AUDİT",
      administration: "İDARƏETMƏ VƏ SRE",
      overview: "İcmal",
      crm: "Müştərilər (CRM)",
      opportunities: "Fürsətlər Pipeline",
      documents: "Bilik və Sənədlər (RAG)",
      aiAssistant: "AI Köməkçisi və Nəzarət",
      decisionSupport: "Qərar Dəstəyi və Proqnoz",
      marketplace: "AI Bacarıqlar Bazarı",
      agentOrchestration: "Agentlərin İdarəsi",
      approvals: "İnsan Təsdiqi Mərkəzi",
      campaigns: "2X Team Kampaniyaları",
      analyticsObs: "Analitika və İzləmə",
      aiLab: "AI Lab və Modellər",
      partners: "Tərəfdaş Portalı",
      developer: "Developer və SDK Hub",
      billing: "Billing və Xərclər",
      integrations: "İnteqrasiyalar",
      governance: "Müəssisə İdarəçiliyi",
      trustCenter: "Trust Center (NIST RMF)",
      redteam: "Qırmızı Komanda (QA)",
      auditLogs: "Audit Jurnalı",
      securityCenter: "Təhlükəsizlik Mərkəzi",
      adminOps: "SRE Əməliyyat Konsolu",
      designSystem: "Dizayn Sistemi & Tokens",
      settings: "Tənzimləmələr",
    },
    header: {
      searchPlaceholder: "CRM, Sənədlər, Kampaniyalar və Alətlər üzrə axtarış...",
      commandShortcut: "⌘K",
      aiGatewayOperational: "AI Gateway: 99.98% İşləkdir",
      notifications: "Bildirişlər",
      help: "Kömək və Sənədlər",
      profile: "İstifadəçi Profili",
      environment: "Mühit",
      switchWorkspace: "İş sahəsini dəyiş",
      production: "İstehsalat (Prod)",
      staging: "Sınaq (Staging)",
      development: "İnkişaf (Dev)",
    },
    overview: {
      title: "Müəssisə İcmalı və Əməliyyat Mərkəzi",
      subtitle: "Bütün təşkilati sistemlər, 2X kampaniyaları və süni intellekt axınları real vaxt rejimində aktivdir.",
      systemHealth: "Sistem Vəziyyəti",
      allSystemsOperational: "Bütün alt sistemlər nominal rejimdə işləyir",
      kpiContacts: "Aktiv Kontaktlar",
      kpiCampaigns: "Aktiv Kampaniyalar",
      kpiAiRequests: "24 Saatlıq AI Sorğuları",
      kpiSecurityEvents: "Qarşısı Alınan Risklər",
      vsPrev24h: "əvvəlki 24 saata nisbətən",
      vsPrev7d: "əvvəlki həftəyə nisbətən",
      campaignTitle: "2X Team Kampaniyası — Q3 Yüksəliş İzlənməsi",
      campaignSubtitle: "Yalnız startScore < 30 olan Companion-lar Ambassador rütbəsinə yüksələ bilər (Hədəf: 60 xal).",
      eligibleMembers: "Məqbul Üzvlər",
      promotedMembers: "Yüksələn Üzvlər",
      promotionRate: "Yüksəliş Faizi",
      remainingPoints: "qalan xal",
      promotedStatus: "Yüksəldi (Ambassador)",
      activeStatus: "Davam edir (Companion)",
      recentActivityTitle: "Canlı Əməliyyat Axını",
      viewAllActivity: "Bütün audit jurnalına bax",
      quickActions: "Sürətli Əməliyyatlar",
      simulateScore: "Xal Simulyasiyası Et",
      reviewApprovals: "Təsdiqləri Yoxla",
      exportReport: "Hesabatı İxrac Et",
    },
    common: {
      search: "Axtarış",
      filter: "Filtr",
      status: "Status",
      actions: "Əməliyyatlar",
      save: "Yadda saxla",
      cancel: "Ləğv et",
      delete: "Sil",
      approve: "Təsdiq et",
      reject: "İmtina et",
      loading: "Yüklənir...",
      empty: "Məlumat tapılmadı",
      viewDetails: "Təfərrüatlara bax",
      updatedJustNow: "İndicə yeniləndi",
      updatedMinutesAgo: (min: number) => `${min} dəqiqə əvvəl yeniləndi`,
      verified: "Təsdiqlənib",
      benchmark: "Sınaq Məlumatı",
      anonymized: "Anonimləşdirilmiş",
      active: "Aktiv",
      pending: "Gözləmədə",
      completed: "Tamamlandı",
      critical: "Kritik",
      high: "Yüksək",
      medium: "Orta",
      low: "Aşağı",
    },
  },
  en: {
    nav: {
      workspace: "WORKSPACE",
      intelligence: "INTELLIGENCE",
      operations: "OPERATIONS",
      analytics: "ANALYTICS & BI",
      commercial: "ECOSYSTEM & APIS",
      security: "SECURITY & AUDIT",
      administration: "ADMIN & SRE",
      overview: "Overview",
      crm: "CRM / Contacts",
      opportunities: "Opportunities Pipeline",
      documents: "Knowledge & Docs (RAG)",
      aiAssistant: "AI Assistant & Control",
      decisionSupport: "Decision Support & Predictive",
      marketplace: "AI Skills Marketplace",
      agentOrchestration: "Agent Orchestration",
      approvals: "Human Approval Center",
      campaigns: "2X Team Campaigns",
      analyticsObs: "Analytics & Observability",
      aiLab: "AI Lab & Model Registry",
      partners: "Partner Collaboration",
      developer: "Developer & SDK Hub",
      billing: "Billing & AI Economics",
      integrations: "Integrations Platform",
      governance: "Enterprise Governance",
      trustCenter: "Trust Center (NIST RMF)",
      redteam: "Red Teaming QA",
      auditLogs: "Audit Ledger",
      securityCenter: "Security Center",
      adminOps: "SRE Platform Operations",
      designSystem: "Design System & Tokens",
      settings: "Organization Settings",
    },
    header: {
      searchPlaceholder: "Search CRM, Documents, Campaigns, Tools (⌘K)...",
      commandShortcut: "⌘K",
      aiGatewayOperational: "AI Gateway: 99.98% Operational",
      notifications: "Notifications",
      help: "Help & Documentation",
      profile: "User Profile",
      environment: "Environment",
      switchWorkspace: "Switch Workspace",
      production: "Production",
      staging: "Staging",
      development: "Development",
    },
    overview: {
      title: "Enterprise Operations & Command Center",
      subtitle: "All organizational subsystems, 2X campaign engines, and AI pipelines are active in real-time.",
      systemHealth: "System Status",
      allSystemsOperational: "All operational subsystems operating at nominal capacity",
      kpiContacts: "Active Contacts",
      kpiCampaigns: "Active Campaigns",
      kpiAiRequests: "24h AI Gateway Inferences",
      kpiSecurityEvents: "Threats Mitigated",
      vsPrev24h: "vs previous 24 hours",
      vsPrev7d: "vs previous 7 days",
      campaignTitle: "2X Team Campaign — Q3 Trajectory Tracking",
      campaignSubtitle: "Only Companions starting with startScore < 30 are eligible for Ambassador rank upgrade (Target: 60 pts).",
      eligibleMembers: "Eligible Members",
      promotedMembers: "Promoted to Ambassador",
      promotionRate: "Promotion Velocity",
      remainingPoints: "points remaining",
      promotedStatus: "Promoted (Ambassador)",
      activeStatus: "In Progress (Companion)",
      recentActivityTitle: "Live Operational Activity",
      viewAllActivity: "View complete audit ledger",
      quickActions: "Operational Quick Actions",
      simulateScore: "Simulate Member Score",
      reviewApprovals: "Review Approval Queue",
      exportReport: "Export Operational Dossier",
    },
    common: {
      search: "Search",
      filter: "Filter",
      status: "Status",
      actions: "Actions",
      save: "Save changes",
      cancel: "Cancel",
      delete: "Delete",
      approve: "Approve action",
      reject: "Reject",
      loading: "Loading...",
      empty: "No records found",
      viewDetails: "View full details",
      updatedJustNow: "Updated just now",
      updatedMinutesAgo: (min: number) => `Updated ${min}m ago`,
      verified: "Verified",
      benchmark: "Benchmark Data",
      anonymized: "Anonymized",
      active: "Active",
      pending: "Pending",
      completed: "Completed",
      critical: "Critical",
      high: "High",
      medium: "Medium",
      low: "Low",
    },
  },
};

export function getAdminI18n(locale: string = 'az'): AdminDictionary {
  const normalized = (locale === 'en' ? 'en' : 'az') as AdminLocale;
  return ADMIN_TRANSLATIONS[normalized];
}

export function formatAdminNumber(num: number, locale: string = 'az'): string {
  const loc = locale === 'az' ? 'az-AZ' : 'en-US';
  return new Intl.NumberFormat(loc).format(num);
}

export function formatAdminCurrency(amount: number, locale: string = 'az', currency: string = 'USD'): string {
  const loc = locale === 'az' ? 'az-AZ' : 'en-US';
  return new Intl.NumberFormat(loc, { style: 'currency', currency }).format(amount);
}

export function formatAdminDate(dateStr: string | Date, locale: string = 'az'): string {
  const d = typeof dateStr === 'string' ? new Date(dateStr) : dateStr;
  const loc = locale === 'az' ? 'az-AZ' : 'en-US';
  return d.toLocaleDateString(loc, { month: 'short', day: 'numeric', year: 'numeric' });
}
