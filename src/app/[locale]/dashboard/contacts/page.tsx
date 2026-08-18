"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { 
  Users, 
  Plus, 
  Search, 
  Mail, 
  Phone, 
  Building2, 
  Trash2, 
  X, 
  Check, 
  Download, 
  Filter,
  UserPlus,
  MoreHorizontal,
  ArrowUpDown,
  FileSpreadsheet,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { getAdminI18n, AdminLocale, formatAdminDate } from "@/lib/admin-i18n";

interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  status: "ACTIVE" | "LEAD" | "ENTERPRISE";
  createdAt: string;
  lastActivity: string;
}

const initialContacts: Contact[] = [
  { id: "cnt_1", firstName: "Aydan", lastName: "Mammadova", email: "aydan@techaz.az", phone: "+994 50 123 4567", company: "TechAz LLC", role: "CTO", status: "ENTERPRISE", createdAt: "2026-06-12", lastActivity: "2h ago" },
  { id: "cnt_2", firstName: "Kamran", lastName: "Huseynov", email: "kamran@bakusoft.az", phone: "+994 55 987 6543", company: "BakuSoft", role: "Product VP", status: "ACTIVE", createdAt: "2026-07-04", lastActivity: "1d ago" },
  { id: "cnt_3", firstName: "Nigar", lastName: "Aliyeva", email: "nigar@datamind.az", phone: "+994 70 456 7890", company: "DataMind", role: "Lead Architect", status: "LEAD", createdAt: "2026-08-01", lastActivity: "3d ago" },
  { id: "cnt_4", firstName: "Farid", lastName: "Hasanov", email: "farid@aisolutions.az", phone: "+994 77 321 9876", company: "AI Solutions AZ", role: "Managing Director", status: "ENTERPRISE", createdAt: "2026-05-19", lastActivity: "5h ago" },
  { id: "cnt_5", firstName: "Sevda", lastName: "Rustamova", email: "sevda@finpay.az", phone: "+994 51 654 3210", company: "FinPay", role: "Head of Operations", status: "ACTIVE", createdAt: "2026-07-28", lastActivity: "1w ago" },
];

export default function ContactsPage() {
  const params = useParams();
  const locale = ((params?.locale as string) || "az") as AdminLocale;
  const t = getAdminI18n(locale);

  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [newContact, setNewContact] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    role: "Director",
    status: "LEAD" as "ACTIVE" | "LEAD" | "ENTERPRISE"
  });

  const filteredContacts = contacts.filter((c) => {
    const matchesSearch = 
      `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase());
    
    const matchesStatus = filterStatus === "ALL" || c.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(filteredContacts.map(c => c.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds([...selectedIds, id]);
    } else {
      setSelectedIds(selectedIds.filter(i => i !== id));
    }
  };

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContact.firstName || !newContact.email) return;

    const created: Contact = {
      id: `cnt_${Date.now()}`,
      ...newContact,
      createdAt: new Date().toISOString().split('T')[0],
      lastActivity: "Just now"
    };

    setContacts([created, ...contacts]);
    setNewContact({ firstName: "", lastName: "", email: "", phone: "", company: "", role: "Director", status: "LEAD" });
    setIsModalOpen(false);
  };

  const handleDeleteSelected = () => {
    setContacts(contacts.filter(c => !selectedIds.includes(c.id)));
    setSelectedIds([]);
  };

  return (
    <div className="space-y-6">
      
      {/* ═══════════ HEADER ═══════════ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#27292d]">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
            <Users className="w-6 h-6 text-[#ff6b00]" />
            {t.nav.crm}
          </h1>
          <p className="text-xs text-[#a1a1aa] mt-0.5">
            {locale === "az" 
              ? "Təşkilatınızın müştəri bazası (Strict Tenant Isolation altında idarə olunur)."
              : "Organization customer contacts managed under strict multi-tenant isolation."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#ff6b00] text-black font-bold text-xs hover:bg-[#ea580c] transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>{locale === "az" ? "Yeni Əlaqə Əlavə Et" : "Add New Contact"}</span>
          </button>
        </div>
      </div>

      {/* ═══════════ SEARCH & FILTER BAR ═══════════ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="w-3.5 h-3.5 text-[#71717a] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={locale === "az" ? "Ad, email və ya şirkət üzrə axtar..." : "Search by name, email, company..."}
              className="w-full pl-9 pr-3 py-1.5 bg-[#141517] border border-[#27292d] rounded-lg text-xs text-white placeholder-[#71717a] focus:outline-none focus:border-[#3b3e45]"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-[#141517] p-1 rounded-lg border border-[#27292d]">
            {["ALL", "ENTERPRISE", "ACTIVE", "LEAD"].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1 rounded-md text-[11px] font-mono font-bold transition-all ${
                  filterStatus === st ? "bg-[#222428] text-white" : "text-[#71717a] hover:text-[#a1a1aa]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {selectedIds.length > 0 && (
            <button
              onClick={handleDeleteSelected}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold font-mono hover:bg-red-500/20 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{locale === "az" ? `Sil (${selectedIds.length})` : `Delete (${selectedIds.length})`}</span>
            </button>
          )}
        </div>
      </div>

      {/* ═══════════ DATA TABLE ═══════════ */}
      <div className="rounded-xl border border-[#27292d] bg-[#141517] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-[#27292d] bg-[#101113] text-[#71717a] font-mono text-[10px] uppercase tracking-wider">
                <th className="py-3 px-4 w-10">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === filteredContacts.length && filteredContacts.length > 0}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    className="rounded border-[#27292d] bg-[#1a1b1e] text-[#ff6b00] focus:ring-0"
                  />
                </th>
                <th className="py-3 px-4 font-semibold">{locale === "az" ? "Müştəri Adı" : "Contact Name"}</th>
                <th className="py-3 px-4 font-semibold">{locale === "az" ? "Şirkət və Vəzifə" : "Company & Role"}</th>
                <th className="py-3 px-4 font-semibold">Email & Tel</th>
                <th className="py-3 px-4 font-semibold">{locale === "az" ? "Son Aktivlik" : "Last Activity"}</th>
                <th className="py-3 px-4 font-semibold">{t.common.status}</th>
                <th className="py-3 px-4 text-right font-semibold">{t.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27292d]">
              {filteredContacts.length > 0 ? (
                filteredContacts.map((c) => {
                  const isSelected = selectedIds.includes(c.id);
                  return (
                    <tr 
                      key={c.id} 
                      className={`hover:bg-[#1a1b1e] transition-colors cursor-pointer ${isSelected ? "bg-[#1a1b1e]/50" : ""}`}
                      onClick={() => setSelectedContact(c)}
                    >
                      <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => handleSelectOne(c.id, e.target.checked)}
                          className="rounded border-[#27292d] bg-[#1a1b1e] text-[#ff6b00] focus:ring-0"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-[#222428] text-white flex items-center justify-center font-bold font-mono text-[11px]">
                            {c.firstName[0]}{c.lastName[0]}
                          </div>
                          <div>
                            <strong className="text-white block font-semibold">{c.firstName} {c.lastName}</strong>
                            <span className="text-[10px] text-[#71717a] font-mono">{c.id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-[#f4f4f6] font-medium">{c.company}</div>
                        <span className="text-[10px] text-[#71717a] block">{c.role}</span>
                      </td>
                      <td className="py-3 px-4 font-mono text-[#a1a1aa]">
                        <div className="truncate">{c.email}</div>
                        <span className="text-[10px] text-[#71717a] block">{c.phone}</span>
                      </td>
                      <td className="py-3 px-4 font-mono text-[#71717a]">
                        {c.lastActivity}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                          c.status === "ENTERPRISE" 
                            ? "bg-purple-500/10 text-purple-400 border border-purple-500/20" 
                            : c.status === "ACTIVE"
                            ? "bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20"
                            : "bg-[#ff6b00]/10 text-[#ff6b00] border border-[#ff6b00]/20"
                        }`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <button 
                          onClick={() => setSelectedContact(c)}
                          className="p-1 rounded text-[#71717a] hover:text-white hover:bg-[#222428]"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-xs text-[#71717a]">
                    {t.common.empty}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ═══════════ SLIDE-OVER DETAIL DRAWER ═══════════ */}
      {selectedContact && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fadeIn" onClick={() => setSelectedContact(null)}>
          <div 
            className="w-full max-w-md bg-[#141517] border-l border-[#27292d] h-full p-6 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#27292d]">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-[#ff6b00] text-black font-bold flex items-center justify-center font-mono">
                    {selectedContact.firstName[0]}{selectedContact.lastName[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white">{selectedContact.firstName} {selectedContact.lastName}</h3>
                    <span className="text-xs text-[#71717a] font-mono">{selectedContact.company}</span>
                  </div>
                </div>
                <button onClick={() => setSelectedContact(null)} className="p-1.5 rounded-lg text-[#71717a] hover:text-white hover:bg-[#1a1b1e]">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <span className="text-[10px] font-mono text-[#71717a] uppercase font-bold tracking-wider block">
                  {locale === "az" ? "Əlaqə Təfərrüatları" : "Contact Specifications"}
                </span>
                <div className="p-3 rounded-lg bg-[#1a1b1e] border border-[#27292d] space-y-2 font-mono">
                  <div className="flex justify-between">
                    <span className="text-[#71717a]">ID:</span>
                    <span className="text-white">{selectedContact.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#71717a]">Email:</span>
                    <span className="text-white">{selectedContact.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#71717a]">Telefon:</span>
                    <span className="text-white">{selectedContact.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#71717a]">Vəzifə:</span>
                    <span className="text-white">{selectedContact.role}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#71717a]">Status:</span>
                    <span className="text-[#ff6b00] font-bold">{selectedContact.status}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <span className="text-[10px] font-mono text-[#71717a] uppercase font-bold tracking-wider block">
                  {locale === "az" ? "AI Analiz Siqnalı" : "AI Intelligence Signal"}
                </span>
                <div className="p-3 rounded-lg bg-[#1a1b1e] border border-[#27292d] space-y-1 text-text-secondary">
                  <p className="text-white font-medium">Enterprise Expansion Potential: High (88%)</p>
                  <p className="text-[11px]">Recommended Action: Schedule Q3 executive review.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#27292d] flex items-center justify-between">
              <button 
                onClick={() => {
                  setContacts(contacts.filter(c => c.id !== selectedContact.id));
                  setSelectedContact(null);
                }}
                className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 text-xs font-bold font-mono transition-colors"
              >
                {t.common.delete}
              </button>
              <button 
                onClick={() => setSelectedContact(null)}
                className="px-4 py-1.5 rounded-lg bg-[#222428] text-white hover:bg-[#3b3e45] text-xs font-bold transition-colors"
              >
                {t.common.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════ ADD CONTACT MODAL ═══════════ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-[#141517] border border-[#27292d] rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#27292d]">
              <h3 className="font-bold text-base text-white">
                {locale === "az" ? "Yeni Əlaqə Yarat" : "Create New Contact"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-[#71717a] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddContact} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[#a1a1aa] block font-mono">Ad *</label>
                  <input
                    type="text"
                    required
                    value={newContact.firstName}
                    onChange={(e) => setNewContact({ ...newContact, firstName: e.target.value })}
                    className="w-full p-2 rounded-lg bg-[#1a1b1e] border border-[#27292d] text-white focus:outline-none focus:border-[#ff6b00]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[#a1a1aa] block font-mono">Soyad</label>
                  <input
                    type="text"
                    value={newContact.lastName}
                    onChange={(e) => setNewContact({ ...newContact, lastName: e.target.value })}
                    className="w-full p-2 rounded-lg bg-[#1a1b1e] border border-[#27292d] text-white focus:outline-none focus:border-[#ff6b00]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[#a1a1aa] block font-mono">Email *</label>
                <input
                  type="email"
                  required
                  value={newContact.email}
                  onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                  className="w-full p-2 rounded-lg bg-[#1a1b1e] border border-[#27292d] text-white focus:outline-none focus:border-[#ff6b00]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[#a1a1aa] block font-mono">Şirkət</label>
                  <input
                    type="text"
                    value={newContact.company}
                    onChange={(e) => setNewContact({ ...newContact, company: e.target.value })}
                    className="w-full p-2 rounded-lg bg-[#1a1b1e] border border-[#27292d] text-white focus:outline-none focus:border-[#ff6b00]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[#a1a1aa] block font-mono">Status</label>
                  <select
                    value={newContact.status}
                    onChange={(e) => setNewContact({ ...newContact, status: e.target.value as any })}
                    className="w-full p-2 rounded-lg bg-[#1a1b1e] border border-[#27292d] text-white focus:outline-none focus:border-[#ff6b00]"
                  >
                    <option value="LEAD">LEAD</option>
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="ENTERPRISE">ENTERPRISE</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-[#27292d] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-[#1a1b1e] text-[#a1a1aa] hover:text-white"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#ff6b00] text-black font-bold hover:bg-[#ea580c] transition-colors"
                >
                  {t.common.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
