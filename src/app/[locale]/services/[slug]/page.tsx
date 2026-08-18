import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const serviceData: Record<string, any> = {
    "ui-ux": {
      title: "UI/UX Design",
      desc: "We craft interfaces that are not just visually stunning, but functionally perfect. Combining human psychology with bleeding-edge design trends like Glassmorphism and Spatial UI.",
      benefits: ["Increased Conversion Rates", "Lower Churn", "Premium Brand Perception"],
    },
    "product-design": {
      title: "Product Design",
      desc: "End-to-end product strategy. From user research and wireframing to high-fidelity prototyping and design system creation.",
      benefits: ["Scalable Design Systems", "User-Centric Architecture", "Agile Prototyping"],
    },
    "ai-solutions": {
      title: "AI Solutions",
      desc: "Custom machine learning infrastructure. We train and deploy predictive models tailored exactly to your enterprise data.",
      benefits: ["Data-Driven Decisions", "Automated Insights", "Operational Efficiency"],
    },
    "ai-agents": {
      title: "AI Agents & Automation",
      desc: "Autonomous LLM-powered agents that handle customer support, internal routing, and complex multi-step workflows without human intervention.",
      benefits: ["24/7 Operations", "Reduced Overhead Costs", "Instant Response Times"],
    },
    "mvp-development": {
      title: "Startup MVP Development",
      desc: "Launch your startup in weeks, not months. We build robust, scalable Minimum Viable Products using Next.js, Node, and Cloud infrastructure.",
      benefits: ["Rapid Go-To-Market", "Investor-Ready Quality", "Scalable Tech Stack"],
    },
    "branding": {
      title: "Branding & Identity",
      desc: "Establishing a commanding market presence through bold typography, memorable logos, and comprehensive brand guidelines.",
      benefits: ["Market Differentiation", "Consistent Communication", "Strong Brand Recall"],
    },
    "digital-transformation": {
      title: "Digital Transformation",
      desc: "Modernizing legacy enterprise systems. Migrating to the cloud, digitizing paper workflows, and integrating API-first architectures.",
      benefits: ["Future-Proof Infrastructure", "Enhanced Security", "Global Accessibility"],
    }
  };

  const data = serviceData[params.slug];

  if (!data) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-24 pb-32">
      <section className="px-4 sm:px-6 lg:px-8 mt-16 max-w-4xl mx-auto w-full">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          {data.title}
        </h1>
        <p className="text-2xl text-text-secondary leading-relaxed mb-12">
          {data.desc}
        </p>

        <div className="glass-panel p-10 rounded-3xl mb-16">
          <h2 className="text-2xl font-bold mb-6">Key Benefits</h2>
          <div className="flex flex-col gap-4">
            {data.benefits.map((benefit: string, i: number) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-brand" />
                <span className="text-lg text-text-primary">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-brand/10 border border-brand/20 p-10 rounded-3xl text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to start?</h2>
          <p className="text-text-secondary mb-8">Let's discuss how our {data.title} expertise can elevate your business.</p>
          <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-brand text-black font-semibold hover:bg-brand-light transition-colors">
            Contact Us <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
