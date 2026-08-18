"use client";

import { CASE_STUDY_CATEGORIES } from "@/lib/case-studies-data";
import { Filter } from "lucide-react";

interface FilterBarProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  resultCount: number;
}

export function FilterBar({ activeCategory, onSelectCategory, resultCount }: FilterBarProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Horizontal scrollable pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          <div className="flex items-center gap-1.5 text-text-muted text-xs font-mono font-bold uppercase tracking-wider mr-2 shrink-0">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </div>

          {CASE_STUDY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-bold font-mono uppercase tracking-wider transition-all duration-300 shrink-0 ${
                  isSelected
                    ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105"
                    : "bg-white/5 border border-white/10 text-text-secondary hover:text-white hover:border-white/30"
                }`}
                aria-pressed={isSelected}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Results Counter */}
        <div className="text-xs font-mono text-text-muted shrink-0 text-right">
          Showing <span className="text-brand font-bold">{resultCount}</span> Case Studies
        </div>
      </div>
    </div>
  );
}
