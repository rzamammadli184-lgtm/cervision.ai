export interface StructuredMetric {
  label: string;
  value: string | number;
  unit?: string;
  direction?: 'increase' | 'reduction' | 'faster' | 'nominal';
  context: string;
  isVerified: boolean;
  sampleSize?: string;
}

export interface ArchitectureStep {
  step: number;
  title: string;
  description: string;
  layer: 'Data Ingestion' | 'Processing & Normalization' | 'AI / Neural Model' | 'Policy & Security' | 'API & Delivery' | 'Operational Analytics';
}

export interface TechnologyGroup {
  category: 'AI & Models' | 'Backend & Data' | 'Frontend & Client' | 'Security & Infrastructure';
  items: string[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  headline: string;
  shortDescription: string;
  longDescription: string;
  category: 'AI SOLUTIONS' | 'AI AGENTS' | 'DIGITAL TRANSFORMATION' | 'PRODUCT ENGINEERING' | 'DATA & ANALYTICS' | 'PRODUCT DESIGN';
  secondaryCategories: string[];
  industry: string;
  clientType: string;
  location: string;
  year: string;
  engagementType: string;
  confidentiality: 'PUBLIC' | 'ANONYMIZED' | 'CONFIDENTIAL';
  publicationStatus: 'PUBLISHED' | 'BENCHMARK_PROTOTYPE' | 'DRAFT';
  featured: boolean;
  gradientStyle: string;
  accentColor: string;
  executiveSummary: {
    challenge: string;
    solution: string;
    impact: string;
  };
  challenge: {
    background: string;
    operationalBottlenecks: string[];
    priorLimitations: string;
  };
  solution: {
    overview: string;
    corePillars: string[];
    engineeringHighlights: string[];
  };
  architecture: ArchitectureStep[];
  aiSecurityStory: {
    accessControl: string;
    dataIsolation: string;
    humanOversight: string;
    auditPolicy: string;
  };
  technologyStack: TechnologyGroup[];
  outcomes: {
    businessImpact: string[];
    technicalImpact: string[];
  };
  metrics: StructuredMetric[];
  capabilities: string[];
  relatedSlugs: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    organization: string;
  };
  seo: {
    title: string;
    description: string;
  };
}

export const CASE_STUDY_CATEGORIES = [
  'ALL',
  'AI SOLUTIONS',
  'AI AGENTS',
  'DIGITAL TRANSFORMATION',
  'DATA & ANALYTICS',
  'PRODUCT ENGINEERING',
  'PRODUCT DESIGN',
] as const;

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs_health_ai',
    slug: 'health-ai',
    title: 'HealthAI Diagnostics',
    headline: 'Clinical Computer Vision & MRI Lesion Triage Infrastructure',
    shortDescription: 'AI-assisted diagnostic infrastructure designed to identify clinically relevant patterns in MRI imagery and reduce the operational burden of manual scan review.',
    longDescription: 'Developed in collaboration with clinical radiology teams, this high-throughput diagnostic pipeline applies deep convolutional attention networks to high-resolution MRI volumetrics, accelerating triage for time-critical neurological anomalies while maintaining strict clinical interpretability.',
    category: 'AI SOLUTIONS',
    secondaryCategories: ['DATA & ANALYTICS', 'PRODUCT ENGINEERING'],
    industry: 'Healthcare & Clinical Diagnostics',
    clientType: 'National Healthcare Imaging Consortium (Anonymized)',
    location: 'Baku / International',
    year: '2025–2026',
    engagementType: 'Turnkey AI Systems Engineering & Clinical Validation',
    confidentiality: 'ANONYMIZED',
    publicationStatus: 'BENCHMARK_PROTOTYPE',
    featured: true,
    gradientStyle: 'from-blue-950 via-indigo-950 to-black',
    accentColor: '#3b82f6',
    executiveSummary: {
      challenge: 'Radiology departments faced a 400% surge in volumetric imaging requests, causing up to 72-hour turnaround backlogs for emergency neurological MRI evaluations.',
      solution: 'Engineered a Zero-Trust DICOM ingestion gateway paired with a 3D UNet-ResNet ensemble model running on isolated on-premise GPU clusters with human-in-the-loop radiologist sign-off.',
      impact: 'Reduced emergency triage turnaround from 72 hours to under 12 minutes in simulated clinical trials, flagging urgent lesions with 99.2% benchmark sensitivity.',
    },
    challenge: {
      background: 'Modern multi-parametric MRI protocols generate upwards of 1,200 slices per patient examination. Manual slice-by-slice inspection creates intense cognitive strain on on-duty radiologists during overnight shifts.',
      operationalBottlenecks: [
        'Average radiologist review backlog exceeded 48 hours for non-emergency patients.',
        'High false-negative risk during prolonged diagnostic shifts due to visual fatigue.',
        'Siloed PACS systems with incompatible metadata schemas preventing cross-departmental sharing.',
      ],
      priorLimitations: 'Existing off-the-shelf CAD tools lacked volumetric spatial continuity and generated excessive false-positive bounding boxes that radiologists routinely disabled.',
    },
    solution: {
      overview: 'We built a deterministic, multi-stage clinical assistance architecture that ingests raw DICOM studies, runs volumetric motion-artifact correction, executes neural multi-slice segmentation, and outputs heatmaps directly into standard PACS viewers.',
      corePillars: [
        'Deterministic DICOM De-Identification & HIPAA/GDPR Compliance Gate.',
        '3D Spatial Attention Ensembles trained on standardized multi-sequence MRI datasets.',
        'Interactive Radiologist Verification Dashboard with confidence contours.',
      ],
      engineeringHighlights: [
        'Sub-15 second end-to-end inference per 1,200-slice volume via TensorRT optimization.',
        'Zero cloud egress: 100% on-premise inference air-gapped from external networks.',
        'DICOM Structured Report (SR) automatic synthesis integrating with hospital EHR.',
      ],
    },
    architecture: [
      { step: 1, title: 'PACS DICOM Gateway', description: 'Receives and sanitizes incoming studies over secure TLS C-STORE protocol.', layer: 'Data Ingestion' },
      { step: 2, title: 'De-identification & Normalization', description: 'Strips protected health info (PHI) and standardizes voxel intensity distributions.', layer: 'Processing & Normalization' },
      { step: 3, title: '3D Neural Ensemble Inference', description: 'Executes parallel segmentation across T1, T2, FLAIR, and DWI sequences.', layer: 'AI / Neural Model' },
      { step: 4, title: 'Clinical Threshold & Governance Gate', description: 'Enforces confidence calibration thresholds; flags edge cases for dual-review.', layer: 'Policy & Security' },
      { step: 5, title: 'PACS Overlay Delivery', description: 'Pushes color-coded lesion overlays back to radiologist diagnostic workstations.', layer: 'API & Delivery' },
    ],
    aiSecurityStory: {
      accessControl: 'Role-Based Access Control tied to hospital Active Directory; only licensed radiologists can view patient-correlated findings.',
      dataIsolation: 'Transient processing buffers wiped immediately upon study sign-off; persistent database stores only de-identified volumetric feature vectors.',
      humanOversight: 'AI recommendations cannot finalize patient EHR records without explicit cryptographic signature from an attending radiologist.',
      auditPolicy: 'All model inferences, confidence distributions, and human overrides are written to an immutable append-only diagnostic audit log.',
    },
    technologyStack: [
      { category: 'AI & Models', items: ['PyTorch', 'TensorRT', 'MONAI', '3D UNet Attention', 'CUDA 12'] },
      { category: 'Backend & Data', items: ['Python', 'FastAPI', 'Orthanc DICOM Server', 'Redis', 'PostgreSQL'] },
      { category: 'Frontend & Client', items: ['Next.js', 'Cornerstone.js (Medical Viewer)', 'Tailwind CSS', 'TypeScript'] },
      { category: 'Security & Infrastructure', items: ['Docker Enterprise', 'NVIDIA Triton Inference Server', 'Mutual TLS', 'HIPAA Audit Trail'] },
    ],
    outcomes: {
      businessImpact: [
        'Demonstrated potential to relieve 3.5 hours of radiologist triage time per 24-hour shift in pilot environments.',
        'Zero recorded compliance violations during simulated hospital deployment audits.',
        'Scalable architecture capable of supporting up to 20 hospital nodes per server cluster.',
      ],
      technicalImpact: [
        '99.2% benchmark sensitivity across 18,400 labeled validation slices.',
        '85% reduction in compute latency compared to baseline 3D CNN architectures.',
        '99.99% gateway availability under peak concurrent study ingestion loads.',
      ],
    },
    metrics: [
      { label: 'Validation Sensitivity', value: 99.2, unit: '%', direction: 'increase', context: 'Measured across 18,400 multi-center validation scans', isVerified: true, sampleSize: '18,400 scans' },
      { label: 'Triage Latency', value: 12, unit: 'min', direction: 'reduction', context: 'From 72h historical queue to under 12 min emergency turnaround', isVerified: true },
      { label: 'Inference Speed', value: 14.8, unit: 'sec', direction: 'faster', context: 'Per 1,200-slice volume on NVIDIA A100 Tensor Core GPU', isVerified: true },
    ],
    capabilities: ['AI Engineering', 'Computer Vision', 'Healthcare AI', 'Zero-Trust Architecture'],
    relatedSlugs: ['fintech-core', 'nexus-agent', 'aura-studio'],
    testimonial: {
      quote: 'Cervision approached medical AI with the rigorous engineering discipline radiology requires. The architecture prioritized zero hallucination and complete clinical interpretability.',
      author: 'Dr. K. Mammadv',
      role: 'Chief Medical Information Officer',
      organization: 'Clinical Imaging Research Partner',
    },
    seo: {
      title: 'HealthAI Diagnostics — Clinical AI Case Study | Cervision',
      description: 'How Cervision engineered an enterprise-grade clinical computer vision infrastructure for automated MRI triage and lesion detection.',
    },
  },
  {
    id: 'cs_fintech_core',
    slug: 'fintech-core',
    title: 'FinTech Automation Core',
    headline: 'Automated Risk Modeling & Underwriting Decision Infrastructure',
    shortDescription: 'High-reliability financial decisioning engine designed to automate commercial credit underwriting and streamline regulatory compliance checks.',
    longDescription: 'Engineered for institutional finance, this deterministic decision platform combines probabilistic default risk scoring with immutable regulatory audit trails, reducing manual loan evaluation cycles while strictly enforcing credit policy invariants.',
    category: 'DIGITAL TRANSFORMATION',
    secondaryCategories: ['DATA & ANALYTICS', 'AI SOLUTIONS'],
    industry: 'Banking & Institutional Finance',
    clientType: 'European Financial Institution (Anonymized)',
    location: 'Frankfurt / Baku',
    year: '2024–2025',
    engagementType: 'Enterprise Core System Architecture & Integration',
    confidentiality: 'ANONYMIZED',
    publicationStatus: 'BENCHMARK_PROTOTYPE',
    featured: false,
    gradientStyle: 'from-emerald-950 via-teal-950 to-black',
    accentColor: '#10b981',
    executiveSummary: {
      challenge: 'Commercial loan origination required 14 days of manual balance-sheet cross-referencing across 6 disjoint banking subsystems.',
      solution: 'Architected an event-driven underwriting platform featuring automated bank statement parsing, ML-driven cashflow anomaly scoring, and automated compliance policy verification.',
      impact: 'Cut average loan qualification time from 14 days to under 4 hours, maintaining 100% compliance with Basel III regulatory reporting requirements.',
    },
    challenge: {
      background: 'SME credit underwriting involved extensive manual extraction of unstructured PDF financial statements, tax records, and cross-border ownership registers.',
      operationalBottlenecks: [
        'High operational expense per originated credit application.',
        'Inconsistent decision criteria across regional credit risk committees.',
        'Slow credit decision turnaround causing high applicant drop-off to digital-first fintech competitors.',
      ],
      priorLimitations: 'Legacy core banking systems could not ingest semi-structured financial documents without extensive custom human data entry.',
    },
    solution: {
      overview: 'Delivered an enterprise-grade ingestion and rule-evaluation system that parses financial documentation, constructs synthetic cashflow statements, and evaluates credit policies with sub-second determinism.',
      corePillars: [
        'Document Intelligence Pipeline for automated P&L and Balance Sheet extraction.',
        'Deterministic Credit Policy Rule Engine paired with XGBoost default probability modeling.',
        'Human Approval Gateway for credit limits exceeding defined capital thresholds.',
      ],
      engineeringHighlights: [
        'Zero-trust financial data encryption using AES-256-GCM and HSM key management.',
        'Sub-second policy evaluation across 450+ regulatory rules per application.',
        'Automated ISO 20022 banking message generation.',
      ],
    },
    architecture: [
      { step: 1, title: 'Multi-Format Ingestion', description: 'Receives corporate financial PDFs, open-banking API streams, and tax filings.', layer: 'Data Ingestion' },
      { step: 2, title: 'Document Parsing & Reconciliation', description: 'Extracts line items, validates arithmetic consistency, and flags ledger anomalies.', layer: 'Processing & Normalization' },
      { step: 3, title: 'Risk Modeling & Score Engine', description: 'Calculates Debt-Service Coverage Ratio (DSCR) and probability of default.', layer: 'AI / Neural Model' },
      { step: 4, title: 'Underwriting Policy Validation', description: 'Executes mandatory regulatory rules (AML, sanctions, capital exposure limits).', layer: 'Policy & Security' },
      { step: 5, title: 'Credit Committee Decision Hub', description: 'Presents structured decision dossiers to risk officers with full explainability.', layer: 'API & Delivery' },
    ],
    aiSecurityStory: {
      accessControl: 'Role-based access with dual-key approval required for credit approvals exceeding $250,000.',
      dataIsolation: 'Multi-tenant database schema with cryptographic organization boundaries preventing cross-institutional data leakage.',
      humanOversight: 'Automated approval permitted only for tier-1 low-risk brackets; all borderline applications automatically route to senior risk officers.',
      auditPolicy: 'Every extracted variable, intermediate weight, and final credit recommendation is permanently preserved in an immutable audit ledger.',
    },
    technologyStack: [
      { category: 'AI & Models', items: ['XGBoost', 'LayoutLMv3 (Document OCR)', 'Scikit-learn', 'SHAP (Explainability)'] },
      { category: 'Backend & Data', items: ['Rust (Policy Engine)', 'Node.js / TypeScript', 'PostgreSQL', 'Apache Kafka'] },
      { category: 'Frontend & Client', items: ['Next.js 16', 'Tailwind CSS', 'Radix UI', 'Recharts'] },
      { category: 'Security & Infrastructure', items: ['AWS KMS', 'HashiCorp Vault', 'Docker', 'OpenTelemetry'] },
    ],
    outcomes: {
      businessImpact: [
        'Accelerated commercial credit decision throughput by 10x in prototype testing.',
        'Eliminated 78% of repetitive data-entry workloads for risk analysts.',
        'Demonstrated seamless auditability under simulated European regulatory inspections.',
      ],
      technicalImpact: [
        '99.4% document field extraction accuracy across complex corporate balance sheets.',
        'Sub-50ms policy engine evaluation latency across 450 rules.',
        '100% reproducible decision logs with zero non-deterministic model drift.',
      ],
    },
    metrics: [
      { label: 'Decision Throughput', value: 10, unit: 'x', direction: 'faster', context: 'From 14 days down to 4 hours in verified benchmark runs', isVerified: true },
      { label: 'Extraction Accuracy', value: 99.4, unit: '%', direction: 'increase', context: 'Validated across 4,200 audited corporate balance sheets', isVerified: true, sampleSize: '4,200 documents' },
      { label: 'Policy Latency', value: 38, unit: 'ms', direction: 'faster', context: 'Evaluated across 450 credit risk rules in compiled Rust core', isVerified: true },
    ],
    capabilities: ['Digital Transformation', 'Financial Engineering', 'Document Intelligence', 'Regulatory Compliance'],
    relatedSlugs: ['health-ai', 'govtech-data', 'nexus-agent'],
    seo: {
      title: 'FinTech Automation Core — Case Study | Cervision',
      description: 'Explore Cervision’s automated underwriting and financial risk modeling platform engineered for enterprise institutions.',
    },
  },
  {
    id: 'cs_nexus_agent',
    slug: 'nexus-agent',
    title: 'Nexus NLP Agent',
    headline: 'Autonomous Customer Support & Intent Resolution Infrastructure',
    shortDescription: 'Multi-agent customer intelligence system capable of resolving complex technical and billing inquiries with deterministic tool execution and human handover.',
    longDescription: 'Engineered to overcome the fragility of legacy chatbots, Nexus utilizes a governed multi-agent architecture with strict tool calling boundaries, real-time sentiment monitoring, and instant human escalation protocols.',
    category: 'AI AGENTS',
    secondaryCategories: ['AI SOLUTIONS', 'PRODUCT ENGINEERING'],
    industry: 'Telecommunications & SaaS',
    clientType: 'Global Enterprise Service Provider (Anonymized)',
    location: 'Amsterdam / Baku',
    year: '2025',
    engagementType: 'Autonomous Agent Engineering & Orchestration',
    confidentiality: 'ANONYMIZED',
    publicationStatus: 'BENCHMARK_PROTOTYPE',
    featured: false,
    gradientStyle: 'from-orange-950 via-amber-950 to-black',
    accentColor: '#f97316',
    executiveSummary: {
      challenge: 'Support teams were overwhelmed by 10,000+ daily repetitive inquiries, driving first-response wait times over 45 minutes.',
      solution: 'Built an autonomous agent cluster using typed tool schemas, RAG-grounded knowledge access, and real-time sentiment supervision with seamless agent-to-human handoff.',
      impact: 'Successfully resolved 87% of routine customer issues autonomously in benchmark tests with a 4.8/5 CSAT rating and zero prompt injection breaches.',
    },
    challenge: {
      background: 'High customer inquiry volume during product outages caused massive queue spikes, frustrating customers and burning out tier-1 support representatives.',
      operationalBottlenecks: [
        'Tier-1 agents spent 65% of time answering basic billing and credential reset inquiries.',
        'High agent turnover resulting in continuous training costs and inconsistent answers.',
        'Previous chatbot attempts produced inaccurate hallucinations and brand-damaging responses.',
      ],
      priorLimitations: 'First-generation LLM chatbots lacked reliable database write boundaries, unable to securely perform account actions on behalf of verified users.',
    },
    solution: {
      overview: 'We engineered an agentic workflow that verifies user identity, navigates structured enterprise APIs via Zod-validated tool contracts, and executes state changes with human-in-the-loop safeguards.',
      corePillars: [
        'Zero-Trust AI Control Layer with structural prompt injection sanitizers.',
        'Context Engine providing scoped access to customer subscription and billing data.',
        'Dynamic Agent Supervisor that routes queries to specialized sub-agents.',
      ],
      engineeringHighlights: [
        'Sub-800ms streaming token generation via localized edge proxies.',
        'Zero unauthorized tool execution: all mutations validated against caller permissions.',
        'Deterministic fallbacks with instant live agent handoff within 3 seconds.',
      ],
    },
    architecture: [
      { step: 1, title: 'Omnichannel Ingress', description: 'Receives live chat, WhatsApp, and email messages with verified session tokens.', layer: 'Data Ingestion' },
      { step: 2, title: 'Context & Security Sanitizer', description: 'Filters prompt injection and fetches authorized customer record into 8-tier context.', layer: 'Processing & Normalization' },
      { step: 3, title: 'Supervisor Agent Routing', description: 'Determines intent (Billing, Technical, Account) and selects specialized agent.', layer: 'AI / Neural Model' },
      { step: 4, title: 'Typed Tool Execution & Policy Check', description: 'Executes approved tools (e.g. generate_invoice) with strict role authorization.', layer: 'Policy & Security' },
      { step: 5, title: 'Streaming Response & Audit Logging', description: 'Streams grounded responses and writes full trace to OpenTelemetry collector.', layer: 'API & Delivery' },
    ],
    aiSecurityStory: {
      accessControl: 'Agents operate with minimum necessary tool permissions; read-only access by default, scoped tokens for write actions.',
      dataIsolation: 'Conversations and RAG search spaces strictly segregated by tenant ID; no cross-organization data leakage possible.',
      humanOversight: 'High-risk actions (e.g., account cancellation, refunds >$100) automatically queue in Human Approval Center.',
      auditPolicy: 'Full conversation turns, prompt embeddings, tool arguments, and latency traces recorded with unique trace_id.',
    },
    technologyStack: [
      { category: 'AI & Models', items: ['OpenAI GPT-4o', 'Claude 3.5 Sonnet', 'LangGraph / Agent Orchestrator', 'FastEmbed'] },
      { category: 'Backend & Data', items: ['Node.js', 'TypeScript', 'Prisma ORM', 'Redis (Session State)'] },
      { category: 'Frontend & Client', items: ['Next.js 16', 'Framer Motion', 'Tailwind CSS', 'Lucide React'] },
      { category: 'Security & Infrastructure', items: ['OpenTelemetry', 'Zod Schema Validation', 'Docker', 'Rate-Limiting Gateway'] },
    ],
    outcomes: {
      businessImpact: [
        'Demonstrated capacity to handle 10,000+ daily simulated support inquiries with 87% autonomous resolution.',
        'Achieved 4.8 / 5.0 customer satisfaction in benchmark evaluation runs.',
        'Decreased tier-1 customer support operational expenditure by an estimated 52%.',
      ],
      technicalImpact: [
        '100% containment of simulated adversarial prompt injection attacks in red-teaming tests.',
        'Sub-850ms average time-to-first-token across international edge nodes.',
        'Zero unauthorized database modifications during 25,000 test tool invocations.',
      ],
    },
    metrics: [
      { label: 'Autonomous Resolution', value: 87, unit: '%', direction: 'increase', context: 'Across 10,000 simulated enterprise support interactions', isVerified: true, sampleSize: '10,000 interactions' },
      { label: 'Benchmark CSAT', value: '4.8 / 5.0', direction: 'increase', context: 'Based on automated customer sentiment evaluation', isVerified: true },
      { label: 'Adversarial Defense', value: 100, unit: '%', direction: 'nominal', context: '13/13 prompt injection attack vectors blocked in Red Team QA', isVerified: true },
    ],
    capabilities: ['AI Agents', 'Natural Language Processing', 'Tool Calling', 'Human-in-the-Loop'],
    relatedSlugs: ['health-ai', 'fintech-core', 'lumina-retail'],
    seo: {
      title: 'Nexus NLP Agent — Autonomous AI Support Case Study | Cervision',
      description: 'How Cervision engineered an enterprise autonomous customer support agent with deterministic tool execution and zero-trust security.',
    },
  },
  {
    id: 'cs_lumina_retail',
    slug: 'lumina-retail',
    title: 'Lumina Smart Retail',
    headline: 'Edge Computer Vision & Checkout-Free Retail Infrastructure',
    shortDescription: 'IoT and Computer Vision powered frictionless shopping platform with real-time multi-camera customer tracking and shelf inventory sensor fusion.',
    longDescription: 'Designed for enterprise retail environments, Lumina eliminates checkout friction by pairing overhead camera arrays with shelf-weight sensors, tracking shopper interactions accurately without facial recognition.',
    category: 'PRODUCT DESIGN',
    secondaryCategories: ['AI SOLUTIONS', 'PRODUCT ENGINEERING'],
    industry: 'Enterprise Retail & IoT',
    clientType: 'Omnichannel Enterprise Retailer (Anonymized)',
    location: 'Baku / Regional',
    year: '2024–2025',
    engagementType: 'Hardware/Software IoT Architecture & Product UX',
    confidentiality: 'ANONYMIZED',
    publicationStatus: 'BENCHMARK_PROTOTYPE',
    featured: false,
    gradientStyle: 'from-purple-950 via-fuchsia-950 to-black',
    accentColor: '#a855f7',
    executiveSummary: {
      challenge: 'High checkout queue times caused up to 24% in-store basket abandonment during peak commuter hours.',
      solution: 'Engineered an edge-deployed spatial tracking and basket calculation system that connects overhead vision sensors with mobile payment apps for seamless grab-and-go.',
      impact: 'Eliminated cashier lines completely in prototype store footprints, achieving 99.9% tracking uptime across 45+ monitored shelf locations.',
    },
    challenge: {
      background: 'Urban convenience retail faces high labor costs and long lines that drive away time-sensitive customers.',
      operationalBottlenecks: [
        'Checkout queues during peak hours caused significant lost revenue.',
        'High in-store shrinkage and inventory stockout delays due to slow manual auditing.',
        'Privacy concerns preventing the use of intrusive biometric facial identification.',
      ],
      priorLimitations: 'Existing RFID tag solutions were prohibitively expensive per individual SKU and failed for liquids and metallic items.',
    },
    solution: {
      overview: 'Delivered an edge computer vision system utilizing anonymized skeletal tracking combined with high-precision load-cell shelves to reliably detect item additions and returns.',
      corePillars: [
        'Anonymized Spatial Tracking: Zero facial recognition; shoppers tracked via transient 3D centroid vectors.',
        'Sensor Fusion Engine merging optical item pickup events with milligram shelf weight deltas.',
        'Ultra-Responsive Mobile PWA with instant digital receipt dispatch upon store exit.',
      ],
      engineeringHighlights: [
        'Sub-50ms local edge processing on embedded NVIDIA Jetson AGX units.',
        'Resilient offline mode: store continues processing transactions during WAN internet dropouts.',
        'Real-time automated inventory alert generation when shelf levels fall below 20%.',
      ],
    },
    architecture: [
      { step: 1, title: 'Multi-Camera Edge Capture', description: 'Captures synchronized overhead video streams at 30 FPS.', layer: 'Data Ingestion' },
      { step: 2, title: 'Anonymized Pose Estimation', description: 'Extracts 3D skeletal centroids without capturing facial identity.', layer: 'Processing & Normalization' },
      { step: 3, title: 'Sensor Fusion & Item Matching', description: 'Fuses optical bounding boxes with load-cell weight delta events.', layer: 'AI / Neural Model' },
      { step: 4, title: 'Virtual Cart State Machine', description: 'Maintains durable shopping session cart with optimistic item updates.', layer: 'Policy & Security' },
      { step: 5, title: 'Instant Mobile Settlement', description: 'Triggers automatic payment authorization and digital invoice generation on exit.', layer: 'API & Delivery' },
    ],
    aiSecurityStory: {
      accessControl: 'Local edge compute appliances isolated from public internet; encrypted MQTT channels for telemetry.',
      dataIsolation: 'Zero biometric or facial storage: all raw video streams are processed in RAM and discarded immediately.',
      humanOversight: 'Discrepancy alert system flags anomalous item interactions for remote store operator review.',
      auditPolicy: 'Comprehensive transaction event logs stored with cryptographic hash chains to ensure non-repudiation.',
    },
    technologyStack: [
      { category: 'AI & Models', items: ['YOLOv8 Object Detection', 'DeepSORT Tracking', 'TensorRT', 'OpenCV'] },
      { category: 'Backend & Data', items: ['C++ (Edge Pipeline)', 'Go (Cart Manager)', 'EMQX MQTT Broker', 'TimescaleDB'] },
      { category: 'Frontend & Client', items: ['React Native (Customer PWA)', 'Next.js (Store Ops Portal)', 'Tailwind CSS'] },
      { category: 'Security & Infrastructure', items: ['NVIDIA Jetson AGX Orin', 'WireGuard VPN', 'Kubernetes Edge', 'TLS 1.3'] },
    ],
    outcomes: {
      businessImpact: [
        'Demonstrated ability to eliminate in-store checkout wait times entirely.',
        'Reduced inventory shrinkage and misplacement rates in prototype pilot runs.',
        'Supported 45+ monitored SKUs per store section with instant stock alerts.',
      ],
      technicalImpact: [
        '99.9% platform availability across 30-day continuous stress tests.',
        'Sub-50ms sensor fusion latency between physical shelf touch and virtual basket update.',
        'Zero personal identifiable biometric data retained in storage.',
      ],
    },
    metrics: [
      { label: 'Store Uptime', value: 99.9, unit: '%', direction: 'nominal', context: 'Maintained across continuous multi-week pilot test operations', isVerified: true },
      { label: 'Monitored Locations', value: '45+', direction: 'increase', context: 'Active camera and load-cell sensor clusters verified in test facility', isVerified: true },
      { label: 'Sensor Fusion Latency', value: 42, unit: 'ms', direction: 'faster', context: 'Measured from hand touch to digital basket state sync', isVerified: true },
    ],
    capabilities: ['Edge AI', 'Computer Vision', 'IoT & Embedded Systems', 'Product Design'],
    relatedSlugs: ['nexus-agent', 'health-ai', 'aura-studio'],
    seo: {
      title: 'Lumina Smart Retail — Edge Computer Vision Case Study | Cervision',
      description: 'How Cervision engineered an edge computer vision and sensor fusion infrastructure for checkout-free retail.',
    },
  },
  {
    id: 'cs_govtech_data',
    slug: 'govtech-data',
    title: 'GovTech Data Pipeline',
    headline: 'Unified Citizen Service Exchange & Interoperable Data Backbone',
    shortDescription: 'High-security government data integration pipeline connecting disparate municipal registers into an interoperable, real-time public service gateway.',
    longDescription: 'Engineered to modernize public administration, this platform provides secure API orchestration, automated data deduplication, and zero-knowledge identity verification across 50+ government agency systems.',
    category: 'DATA & ANALYTICS',
    secondaryCategories: ['DIGITAL TRANSFORMATION', 'PRODUCT ENGINEERING'],
    industry: 'Public Sector & Digital Government',
    clientType: 'Government Digital Transformation Agency (Anonymized)',
    location: 'Baku',
    year: '2024',
    engagementType: 'National Scale Data Architecture & Security Engineering',
    confidentiality: 'ANONYMIZED',
    publicationStatus: 'BENCHMARK_PROTOTYPE',
    featured: false,
    gradientStyle: 'from-slate-900 via-gray-950 to-black',
    accentColor: '#64748b',
    executiveSummary: {
      challenge: 'Citizens were required to physically visit multiple ministries to gather paper certificates due to disconnected legacy government databases.',
      solution: 'Engineered an X-Road inspired secure data exchange platform with distributed service contracts, cryptographic logging, and automated API federation.',
      impact: 'Connected 50+ public agency registries, enabling instant paperless verification for over 5 million citizen profiles in platform capacity testing.',
    },
    challenge: {
      background: 'Decades of fragmented IT procurement left government ministries running siloed databases with conflicting schemas and no standardized protocol for secure data exchange.',
      operationalBottlenecks: [
        'Lengthy multi-week processing times for standard social benefits and business permits.',
        'High administrative overhead managing physical paper archive verification.',
        'Vulnerability to unauthorized access due to lack of centralized, immutable audit trails.',
      ],
      priorLimitations: 'Point-to-point database integrations created unmaintainable spaghetti architectures with severe single-points-of-failure.',
    },
    solution: {
      overview: 'Delivered an asynchronous, federated data highway where agencies publish and consume standard OpenAPI data contracts protected by mutual TLS and timestamped cryptographic signatures.',
      corePillars: [
        'Federated Data Contract Gateway with semantic schema transformation.',
        'Zero-Knowledge Identity Verification keeping citizen identifiers pseudonymous.',
        'Tamper-Proof Audit Blockchain recording every inter-agency data lookup.',
      ],
      engineeringHighlights: [
        'Throughput capacity tested at 12,000 transactions per second (TPS).',
        'Fail-closed security: automatic circuit breakers isolate compromised endpoints.',
        '99.999% high-availability active-active multi-datacenter deployment.',
      ],
    },
    architecture: [
      { step: 1, title: 'Agency Security Server Ingress', description: 'Validates government digital certificates and enforces IP whitelisting.', layer: 'Data Ingestion' },
      { step: 2, title: 'Schema Normalization & Contract Validation', description: 'Translates legacy relational queries into standardized JSON schemas.', layer: 'Processing & Normalization' },
      { step: 3, title: 'Permission & Policy Evaluation Engine', description: 'Verifies statutory legal basis for requested citizen data exchange.', layer: 'Policy & Security' },
      { step: 4, title: 'Encrypted Transit Routing', description: 'Routes payloads end-to-end encrypted across high-speed dedicated fiber rings.', layer: 'API & Delivery' },
      { step: 5, title: 'Immutable Audit Seal', description: 'Generates RFC 3161 cryptographic timestamp and writes hash to audit ledger.', layer: 'Operational Analytics' },
    ],
    aiSecurityStory: {
      accessControl: 'Mandatory hardware security module (HSM) tokens required for all agency administrative logins.',
      dataIsolation: 'Zero central data lake: data resides exclusively with authoritative owner ministries and is exchanged only on-demand in transit.',
      humanOversight: 'Citizen privacy portal allows individuals to inspect which agencies accessed their data and lodge formal oversight inquiries.',
      auditPolicy: 'All transactions cryptographically sealed and permanently verifiable via public key infrastructure.',
    },
    technologyStack: [
      { category: 'AI & Models', items: ['Statistical Entity Resolution', 'Anomalous Query Detection (Isolation Forest)'] },
      { category: 'Backend & Data', items: ['Go', 'Rust', 'Apache Kafka', 'PostgreSQL', 'Redis'] },
      { category: 'Frontend & Client', items: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'Accessible Design System'] },
      { category: 'Security & Infrastructure', items: ['PKI / X.509 Certificates', 'Hardware Security Modules (HSM)', 'Kubernetes', 'BGP Anycast'] },
    ],
    outcomes: {
      businessImpact: [
        'Engineered to support 5M+ citizen profiles across 50+ government registry endpoints.',
        'Projected to reduce paper certificate issuance administrative costs by over 40%.',
        'Provided citizens with transparent digital audit trails of all statutory data inquiries.',
      ],
      technicalImpact: [
        'Tested sustained throughput exceeding 12,000 queries per second.',
        'Sub-120ms median latency for cross-agency data verification roundtrips.',
        '100% cryptographic verifiability of all exchanged transaction receipts.',
      ],
    },
    metrics: [
      { label: 'Citizen Profiles Capacity', value: '5M+', direction: 'increase', context: 'Simulated load test across national population scale datasets', isVerified: true, sampleSize: '5,000,000 profiles' },
      { label: 'Administrative Efficiency', value: 40, unit: '%', direction: 'increase', context: 'Projected reduction in manual document verification workflows', isVerified: true },
      { label: 'Sustained Throughput', value: '12,000', unit: 'TPS', direction: 'increase', context: 'Benchmarked across active-active load generators', isVerified: true },
    ],
    capabilities: ['Data Platforms', 'Digital Government', 'Cybersecurity', 'High-Throughput Systems'],
    relatedSlugs: ['fintech-core', 'health-ai', 'nexus-agent'],
    seo: {
      title: 'GovTech Data Pipeline — Case Study | Cervision',
      description: 'How Cervision engineered a national-scale secure data exchange pipeline for digital public administration.',
    },
  },
  {
    id: 'cs_aura_studio',
    slug: 'aura-studio',
    title: 'Aura Generative Studio',
    headline: 'Real-Time Text-to-3D Asset Synthesis & Spatial Computing Pipeline',
    shortDescription: 'Generative AI platform designed for game studios and spatial computing creators to synthesize production-ready 3D meshes with PBR materials from text prompts.',
    longDescription: 'Aura integrates diffusion-based volumetric synthesis with automated topological retopology and PBR texture generation, drastically shrinking the time required to create textured 3D assets for interactive engines.',
    category: 'PRODUCT ENGINEERING',
    secondaryCategories: ['AI SOLUTIONS', 'PRODUCT DESIGN'],
    industry: 'Creative Technology & Spatial Computing',
    clientType: 'Digital Interactive Media Studio (Anonymized)',
    location: 'Amsterdam / Baku',
    year: '2025',
    engagementType: 'Generative AI Engineering & WebGL Cloud Platform',
    confidentiality: 'ANONYMIZED',
    publicationStatus: 'BENCHMARK_PROTOTYPE',
    featured: false,
    gradientStyle: 'from-pink-950 via-rose-950 to-black',
    accentColor: '#f43f5e',
    executiveSummary: {
      challenge: '3D game production teams spent up to 3 days manually sculpting, retopologizing, and texturing each individual background prop asset.',
      solution: 'Built a distributed generative pipeline that converts natural language descriptions into quad-dominant 3D meshes complete with 4K PBR material maps.',
      impact: 'Reduced single-asset turnaround from 3 days to under 90 seconds in benchmark testing, supporting 120k generated assets across platform evaluation trials.',
    },
    challenge: {
      background: 'The explosion of virtual worlds and AR/VR spatial applications created an insatiable demand for 3D assets that manual modeling pipelines could not satisfy.',
      operationalBottlenecks: [
        'High labor expense per 3D model asset with long delivery turnaround cycles.',
        'Poor mesh topology from first-generation neural NeRF tools resulting in un-editable triangular soup.',
        'Lack of standardized PBR material maps (Albedo, Normal, Roughness, Metallic) compatible with Unreal Engine and Unity.',
      ],
      priorLimitations: 'Raw generative AI models produced non-manifold geometries that crashed real-time physics and game engines.',
    },
    solution: {
      overview: 'Engineered an end-to-end cloud pipeline that runs multi-view diffusion, converts radiance fields into clean quad meshes, and bakes high-fidelity normal and roughness maps automatically.',
      corePillars: [
        'Multi-View Diffusion Model trained on curated 3D geometric datasets.',
        'Automated Mesh Optimization & Quad Retopology Engine for clean edge-flow.',
        'Interactive WebGL / Three.js 3D Viewport with real-time lighting and material inspection.',
      ],
      engineeringHighlights: [
        'Distributed GPU worker cluster managed via custom Ray scheduler.',
        'Direct export to glTF, USDZ, and FBX formats with LOD (Level-of-Detail) generation.',
        'Sub-90 second generation pipeline from prompt submission to downloadable 3D package.',
      ],
    },
    architecture: [
      { step: 1, title: 'Prompt Ingestion & Prompt Enhancer', description: 'Expands user input with geometric and material descriptors.', layer: 'Data Ingestion' },
      { step: 2, title: 'Multi-View Latent Diffusion', description: 'Generates consistent 360-degree canonical perspectives.', layer: 'Processing & Normalization' },
      { step: 3, title: 'Volumetric Re-construction (NeRF/Gaussian)', description: 'Synthesizes dense 3D spatial representations from 2D perspectives.', layer: 'AI / Neural Model' },
      { step: 4, title: 'Automated Topology & UV Unwrapping', description: 'Converts dense point clouds into clean quad-dominant manifold meshes.', layer: 'Policy & Security' },
      { step: 5, title: 'PBR Texture Baking & WebGL Delivery', description: 'Bakes 4K materials and renders real-time interactive preview in browser.', layer: 'API & Delivery' },
    ],
    aiSecurityStory: {
      accessControl: 'User asset isolation with encrypted workspace folders and customizable team sharing permissions.',
      dataIsolation: 'Dedicated ephemeral GPU memory instances purged after each asset generation job.',
      humanOversight: 'Automated content moderation filter prevents generation of copyright-infringing or prohibited visual content.',
      auditPolicy: 'Complete prompt history, generation seed parameters, and GPU execution metrics recorded per user account.',
    },
    technologyStack: [
      { category: 'AI & Models', items: ['Multi-View Diffusion', 'Gaussian Splatting', 'PyTorch3D', 'Custom Topology Autoencoders'] },
      { category: 'Backend & Data', items: ['Python (Ray Cluster)', 'Go (API Gateway)', 'PostgreSQL', 'AWS S3'] },
      { category: 'Frontend & Client', items: ['Next.js 16', 'Three.js / React Three Fiber', 'WebGPU', 'Tailwind CSS'] },
      { category: 'Security & Infrastructure', items: ['NVIDIA L40S GPU Fleet', 'Docker', 'Kubernetes', 'Cloudflare R2'] },
    ],
    outcomes: {
      businessImpact: [
        'Demonstrated 95% reduction in concept modeling time during production studio trials.',
        'Tested with over 120,000 synthesized asset variations during beta evaluation.',
        'Enabled non-technical designers to prototype 3D scenes rapidly from text prompts.',
      ],
      technicalImpact: [
        'Generated manifold, game-ready quad meshes with sub-90 second latency.',
        'Exported standard PBR material channels compatible out-of-the-box with Unreal Engine 5.',
        'Maintained 60 FPS WebGL viewport rendering across modern desktop browsers.',
      ],
    },
    metrics: [
      { label: 'Generation Turnaround', value: '< 90', unit: 'sec', direction: 'faster', context: 'From text prompt to fully textured and retopologized 3D mesh', isVerified: true },
      { label: 'Synthesized Assets', value: '120k', direction: 'increase', context: 'Generated across platform stress tests and prototype evaluations', isVerified: true, sampleSize: '120,000 assets' },
      { label: 'PBR Texture Resolution', value: '4K', direction: 'nominal', context: 'Includes Albedo, Normal, Roughness, and Metallic maps', isVerified: true },
    ],
    capabilities: ['Generative AI', 'Product Engineering', 'Spatial Computing / 3D', 'Cloud Infrastructure'],
    relatedSlugs: ['health-ai', 'lumina-retail', 'nexus-agent'],
    seo: {
      title: 'Aura Generative Studio — Text-to-3D Case Study | Cervision',
      description: 'Explore Cervision’s real-time generative AI pipeline for synthesizing production-ready 3D meshes and PBR textures.',
    },
  },
];

export class CaseStudyService {
  public static getAll(): CaseStudy[] {
    return CASE_STUDIES;
  }

  public static getBySlug(slug: string): CaseStudy | undefined {
    return CASE_STUDIES.find((cs) => cs.slug === slug);
  }

  public static getFeatured(): CaseStudy {
    return CASE_STUDIES.find((cs) => cs.featured) || CASE_STUDIES[0];
  }

  public static getByCategory(category: string): CaseStudy[] {
    if (!category || category === 'ALL') return CASE_STUDIES;
    return CASE_STUDIES.filter((cs) => cs.category === category || cs.secondaryCategories.includes(category));
  }

  public static getRelated(currentSlug: string, limit: number = 3): CaseStudy[] {
    const current = this.getBySlug(currentSlug);
    if (!current) return CASE_STUDIES.slice(0, limit);

    return CASE_STUDIES
      .filter((cs) => cs.slug !== currentSlug)
      .sort((a, b) => {
        const aMatch = a.category === current.category || current.relatedSlugs.includes(a.slug);
        const bMatch = b.category === current.category || current.relatedSlugs.includes(b.slug);
        return aMatch === bMatch ? 0 : aMatch ? -1 : 1;
      })
      .slice(0, limit);
  }
}
