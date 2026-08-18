import Link from "next/link";
import { ArrowRight, BrainCircuit, Rocket, Users, ChevronRight } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { AIAura } from "@/components/ui/AIAura";
import { getDictionary } from "@/dictionaries";
import { Locale } from "@/i18n";

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <div className="flex flex-col gap-24 sm:gap-32 pb-24 sm:pb-32 overflow-hidden relative">
      <AIAura />
      
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24 lg:mt-32 max-w-7xl mx-auto w-full text-center z-10">
        <FadeIn delay={0.1}>
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-border bg-glass mb-6 sm:mb-8 hover:bg-glass-hover transition-colors cursor-pointer">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            <span className="text-xs sm:text-sm font-medium text-text-secondary">{dict.home.badge}</span>
          </div>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 sm:mb-8 leading-[1.1] sm:leading-tight">
            {dict.home.title1} <br className="hidden sm:block" />
            <span className="text-gradient">{dict.home.title2}</span>
          </h1>
        </FadeIn>
        
        <FadeIn delay={0.3}>
          <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-text-secondary mb-10 sm:mb-12 px-4 sm:px-0">
            {dict.home.desc}
          </p>
        </FadeIn>
        
        <FadeIn delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 sm:px-0">
            <Link
              href={`/${locale}/projects`}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand text-black font-semibold hover:bg-brand-light transition-all duration-300 flex items-center justify-center gap-2 group glow-brand"
            >
              {dict.home.explore}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-border bg-glass hover:bg-glass-hover transition-colors font-medium flex items-center justify-center"
            >
              {dict.home.partner}
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* Innovation Stats */}
      <section className="border-y border-border bg-bg-secondary/50 relative z-10">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 pointer-events-none mix-blend-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-border">
            {[
              { value: "15+", label: dict.home.stats.startups },
              { value: "40+", label: dict.home.stats.enterprise },
              { value: "$5M+", label: dict.home.stats.value },
              { value: "10K+", label: dict.home.stats.community },
            ].map((stat, i) => (
              <StaggerItem key={i} className="flex flex-col items-center justify-center text-center px-2 sm:px-4">
                <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">{stat.value}</span>
                <span className="text-xs sm:text-sm text-text-secondary font-medium uppercase tracking-wider">{stat.label}</span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* What is Cervision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <FadeIn className="mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
            {dict.home.about.title1} <br className="hidden sm:block" />
            <span className="text-text-secondary">{dict.home.about.title2}</span>
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-text-secondary leading-relaxed">
            {dict.home.about.desc}
          </p>
        </FadeIn>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[
            {
              icon: <BrainCircuit className="w-6 h-6 sm:w-8 sm:h-8 text-brand" />,
              title: dict.home.about.features.f1_title,
              desc: dict.home.about.features.f1_desc
            },
            {
              icon: <Rocket className="w-6 h-6 sm:w-8 sm:h-8 text-brand" />,
              title: dict.home.about.features.f2_title,
              desc: dict.home.about.features.f2_desc
            },
            {
              icon: <Users className="w-6 h-6 sm:w-8 sm:h-8 text-brand" />,
              title: dict.home.about.features.f3_title,
              desc: dict.home.about.features.f3_desc
            }
          ].map((feature, i) => (
            <StaggerItem key={i} className="glass-panel-hover p-6 sm:p-8 rounded-2xl sm:rounded-3xl relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 blur-[50px] rounded-full group-hover:bg-brand/10 transition-colors" />
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-white/5 flex items-center justify-center mb-6 sm:mb-8 border border-border group-hover:border-brand/30 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{feature.title}</h3>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-6">{feature.desc}</p>
              <div className="flex items-center text-sm font-semibold text-brand opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 group-hover:translate-x-0 duration-300">
                {dict.home.about.learnMore} <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </div>
  );
}
