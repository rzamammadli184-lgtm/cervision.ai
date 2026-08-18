"use client";

import { useState, useEffect, useTransition } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Sparkles, ArrowRight, FolderSearch, RefreshCw } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { AnimatePresence } from "framer-motion";
import { CaseStudyService, CASE_STUDIES } from "@/lib/case-studies-data";
import { CaseStudyCard } from "@/components/case-studies/CaseStudyCard";
import { FeaturedCaseStudy } from "@/components/case-studies/FeaturedCaseStudy";
import { CredibilityStrip } from "@/components/case-studies/CredibilityStrip";
import { FilterBar } from "@/components/case-studies/FilterBar";
import { CapabilitiesSection } from "@/components/case-studies/CapabilitiesSection";
import { MethodologySection } from "@/components/case-studies/MethodologySection";
import { EnterpriseCTA } from "@/components/case-studies/EnterpriseCTA";

export default function ProjectsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const categoryParam = searchParams.get("category")?.toUpperCase() || "ALL";
  const [activeCategory, setActiveCategory] = useState<string>(categoryParam);

  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam);
    }
  }, [categoryParam]);

  const handleCategorySelect = (category: string) => {
    setActiveCategory(category);
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (category === "ALL") {
        params.delete("category");
      } else {
        params.set("category", category.toLowerCase());
      }
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    });
  };

  const filteredProjects = activeCategory === "ALL"
    ? CASE_STUDIES
    : CaseStudyService.getByCategory(activeCategory);

  const featuredProject = CaseStudyService.getFeatured();

  return (
    <div className="flex flex-col overflow-hidden pb-32 space-y-24">
      {/* ═══════════ HERO SECTION ═══════════ */}
      <section className="relative min-h-[55vh] flex items-center px-4 sm:px-6 lg:px-8 pt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-brand/5 via-transparent to-bg-primary pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand/30 bg-brand/5 mb-8">
              <Sparkles className="w-4 h-4 text-brand" />
              <span className="text-xs font-bold text-brand uppercase tracking-wider font-mono">
                PROOF OF WORK & CASE STUDIES
              </span>
            </div>
          </FadeIn>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <FadeIn delay={0.1}>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] text-white">
                Engineering Systems <br />
                <span className="text-gradient">That Create Measurable Advantage.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2} direction="left">
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-lg">
                From clinical AI diagnostics and high-throughput data highways to autonomous agent supervisors, we architect systems around complex enterprise bottlenecks.
              </p>
            </FadeIn>
          </div>

          {/* Credibility Highlights Strip */}
          <CredibilityStrip />
        </div>
      </section>

      {/* ═══════════ FEATURED CASE STUDY ═══════════ */}
      {activeCategory === "ALL" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <FeaturedCaseStudy caseStudy={featuredProject} />
        </section>
      )}

      {/* ═══════════ CASE STUDIES GRID & FILTERS ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
        <FadeIn>
          <FilterBar
            activeCategory={activeCategory}
            onSelectCategory={handleCategorySelect}
            resultCount={filteredProjects.length}
          />
        </FadeIn>

        {filteredProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <CaseStudyCard key={project.id} caseStudy={project} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <FadeIn>
            <div className="glass-panel p-12 rounded-[2rem] border border-white/5 text-center space-y-4 max-w-md mx-auto">
              <FolderSearch className="w-12 h-12 text-text-muted mx-auto" />
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white">No Case Studies in this Category</h3>
                <p className="text-xs text-text-secondary">
                  We are continuously preparing and de-identifying new enterprise case studies for public release.
                </p>
              </div>
              <button
                onClick={() => handleCategorySelect("ALL")}
                className="px-5 py-2.5 rounded-xl bg-white/10 text-white hover:bg-brand hover:text-black transition-all text-xs font-bold font-mono"
              >
                Reset All Filters
              </button>
            </div>
          </FadeIn>
        )}
      </section>

      {/* ═══════════ CAPABILITIES BEHIND THE WORK ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <CapabilitiesSection />
      </section>

      {/* ═══════════ METHODOLOGY LIFECYCLE ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <MethodologySection />
      </section>

      {/* ═══════════ ENTERPRISE CTA ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <EnterpriseCTA />
      </section>
    </div>
  );
}
