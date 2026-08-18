"use client";

import { Settings as SettingsIcon, User, Building2, Shield, Bell, Palette } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-text-secondary mt-1">Manage your account, organization, and platform preferences.</p>
      </div>

      {/* Settings Sections */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Sidebar Nav */}
        <FadeIn>
          <div className="glass-panel p-4 rounded-2xl border border-white/5 space-y-1">
            {[
              { icon: User, label: "Profile", active: true },
              { icon: Building2, label: "Organization", active: false },
              { icon: Shield, label: "Security & Auth", active: false },
              { icon: Bell, label: "Notifications", active: false },
              { icon: Palette, label: "Appearance", active: false },
            ].map((item, i) => (
              <button
                key={i}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${item.active ? "bg-brand/10 text-brand border border-brand/20" : "text-text-secondary hover:bg-white/5 hover:text-white"}`}
              >
                <item.icon className={`w-5 h-5 ${item.active ? "text-brand" : "text-text-muted"}`} />
                {item.label}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Content Area */}
        <FadeIn delay={0.1} className="lg:col-span-2">
          <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-8">
            <div>
              <h2 className="text-xl font-bold mb-1">Profile Settings</h2>
              <p className="text-sm text-text-muted">Update your personal information and preferences.</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex items-center gap-6 pb-6 border-b border-white/5">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand to-blue-500 flex items-center justify-center text-black font-bold text-2xl">
                  RZ
                </div>
                <div>
                  <p className="text-sm text-text-secondary mb-2">Profile Photo</p>
                  <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">
                    Upload New
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">First Name</label>
                  <input type="text" defaultValue="Rashad" className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Last Name</label>
                  <input type="text" defaultValue="Zamanov" className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Email Address</label>
                <input type="email" defaultValue="rashad@cervision.az" className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Role</label>
                <div className="flex items-center gap-3">
                  <span className="px-4 py-3 rounded-xl bg-brand/10 border border-brand/20 text-brand text-sm font-bold">
                    ADMIN
                  </span>
                  <span className="text-xs text-text-muted">Contact your organization owner to change roles.</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex justify-end">
                <button type="submit" className="px-6 py-3 rounded-xl bg-brand text-black font-semibold hover:bg-brand-light transition-colors text-sm">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
