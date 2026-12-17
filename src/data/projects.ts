import type { ProjectItem } from "@/types";

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "chrome-glass-browser",
    index: "01",
    title: "Chrome Glass – Transparent Chromium Browser",
    category: "Desktop Browser · Windows 11",
    year: "2026",
    summary:
      "Full-featured transparent Chromium browser for Windows 11 combining Chromium's power with Fluent Design aesthetics—featuring true Alpha, Acrylic, and Mica transparency, auto-hide vertical/horizontal tabs, and a custom x64 installer.",
    challenge:
      "Rendering true Alpha, Acrylic, and Mica glass translucency on top of Chromium while preserving full browser capabilities including Google OAuth, Chrome extensions, crash-safe session restoration, multi-profile isolation, and DPAPI-secured password storage.",
    contribution:
      "Engineered the Electron, Chromium, React, TypeScript, and Node.js browser integrating Windows DWM & DPAPI, real-time omnibox search suggestions, smooth auto-hide vertical and horizontal tabs, bookmarks, downloads, built-in password management, and a custom Windows x64 installer.",
    technologies: [
      "Electron",
      "Chromium",
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Windows DWM",
      "DPAPI",
    ],
    image: "/images/project_chrome_glass.jpg",
    imageAlt:
      "Chrome Glass transparent Chromium browser new tab page featuring glassmorphic search bar, quick-access shortcuts, and Windows 11 translucent styling",
    secondaryUrl: {
      label: "Download v1.0.0",
      href: "https://github.com/ravimanivel/ChromeGlass/releases/tag/v1.0.0",
    },
    githubUrl: "https://github.com/ravimanivel/ChromeGlass/",
  },
  {
    id: "agentguard-ai-payment-firewall",
    index: "02",
    title: "AgentGuard AI – AI Payment Firewall",
    category: "AI Payment Security",
    year: "2025",
    summary:
      "PayPal Hackathon prototype making autonomous AI shopping safer through financial policies, intelligent risk analysis, and secure payment authorization.",
    challenge:
      "Allowing autonomous AI agents to complete online purchases on a user's behalf without ever sharing PayPal credentials or bypassing real-time spending limits and fraud policies.",
    contribution:
      "Architected the payment firewall layer combining configurable financial guardrails, OpenAI-powered transaction risk evaluation, and secure delegated PayPal payment authorization.",
    technologies: [
      "OpenAI",
      "PayPal",
      "AI Agents",
      "Payment Security",
      "Risk Analysis",
    ],
    image: "/images/project_agentguard_ai_1797330032657.jpg",
    imageAlt:
      "AgentGuard AI payment security firewall interface showing policy guardrails, risk analysis score, and PayPal authorization status",
    liveUrl: "https://paypal-hackathon-eight.vercel.app/",
    githubUrl: "https://github.com/ravimanivel/paypal-hackathon",
  },
  {
    id: "sbfr-digital-banking-platform",
    index: "03",
    title: "SBFR Digital Banking Platform",
    category: "Full Stack Banking",
    year: "2025",
    summary:
      "Full-stack digital banking platform with JWT auth, RBAC, account management, deposits/withdrawals, loan applications with EMI calculator, admin approvals, and AES-256 encryption.",
    challenge:
      "Enforcing role-based access control, AES-256 encryption for sensitive financial fields, consistent deposit and withdrawal ledgers, and multi-step administrative loan approvals across services.",
    contribution:
      "Built the Java Spring Boot and Spring Security backend with JWT auth, RBAC, MongoDB persistence, and Docker packaging alongside a React TypeScript client featuring EMI calculation and admin approval workflows.",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "React",
      "TypeScript",
      "MongoDB",
      "Docker",
    ],
    image: "/images/project_sbfr_banking_1797330033245.jpg",
    imageAlt:
      "SBFR Digital Banking Platform dashboard displaying account balances, recent transactions, loan EMI calculator, and admin approvals",
    liveUrl: "https://banking-application-java-y8eb.vercel.app/",
  },
  {
    id: "finora-personal-finance-manager",
    index: "04",
    title: "FINORA – Personal Finance Manager",
    category: "Personal Finance & AI",
    year: "2025",
    summary:
      "Full-stack personal finance app featuring multi-bank double-entry ledger tracking, smart expense splits & lending, subscription & cash flow analytics, and an AI savings coach.",
    challenge:
      "Maintaining accurate double-entry accounting across multiple bank accounts, shared expense splits, and recurring subscriptions while translating cash flow trends into actionable savings insights.",
    contribution:
      "Engineered the Next.js, React, and TypeScript application backed by MongoDB, interactive Recharts cash flow and subscription analytics, smart lending & split tracking, and an AI savings coach.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "MongoDB",
      "AI",
    ],
    image: "/images/project_finora_finance_1797330037923.jpg",
    imageAlt:
      "FINORA Personal Finance Manager displaying double-entry ledger entries, cash flow trend charts, subscription tracking, and AI savings insights",
    liveUrl: "https://finora-expense-analyst.vercel.app/login",
  },
  {
    id: "institutional-erp-system",
    index: "05",
    title: "Institutional ERP System",
    category: "Enterprise Platform",
    year: "2025 – Present",
    summary:
      "Production enterprise resource planning platform powering academic and administrative workflows across Bishop Heber College, uniting student profiles, admissions, attendance, fees, and salary operations.",
    challenge:
      "Coordinating interdependent institutional modules alongside CCAvenue online fee payments and eSSL biometric attendance migration without interrupting daily campus operations.",
    contribution:
      "Engineered full-stack React, Node.js, Express, and MongoDB modules; implemented CCAvenue payment gateway integration and eSSL biometric migration; managed AWS EC2, AWS S3, and CI/CD production deployments.",
    technologies: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AWS EC2",
      "AWS S3",
      "CCAvenue",
      "CI/CD",
    ],
    image: "/images/project_institutional_erp_1797328350714.jpg",
    imageAlt:
      "Institutional ERP System interface displaying student records, attendance tracking, and fee ledger workflows",
    deploymentNote: "Internal Production Platform · Bishop Heber College",
  },
  {
    id: "exam-invigilator-allocation",
    index: "06",
    title: "Exam Invigilator Allocation System",
    category: "Institutional Automation",
    year: "2024 – 2025",
    summary:
      "Automated examination hall and invigilator scheduling platform built to replace manual assignment sheets across multi-day institutional examination cycles.",
    challenge:
      "Scheduling invigilation duties for over 582 staff members across 8-day examination periods while honoring experience-based allotment rules, shift constraints, and zero-clash requirements.",
    contribution:
      "Designed and implemented the rule-based hall allocation engine, Excel spreadsheet upload and export pipelines, and administrative verification views for clash-free duty rosters.",
    technologies: [
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Excel Data Pipeline",
    ],
    image: "/images/project_exam_allocation_1797328351628.jpg",
    imageAlt:
      "Exam Invigilator Allocation System schedule matrix showing room assignments and clash-free duty slots",
    deploymentNote: "Institutional System · 582+ Staff Automated",
  },
];

export interface AdditionalProject {
  title: string;
  description: string;
  stack: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    title: "Kaipulla Realtime Voting Portal",
    description:
      "Interactive real-time polling system with live analytics, synchronized chat streams, and WebSocket broadcasting.",
    stack: "React.js · Node.js · Express · MongoDB · Socket.io",
    liveUrl: "https://kaipulla-vote-frontend.vercel.app/",
    githubUrl: "https://github.com/ravimanivel/kaipulla_vote_frontend",
  },
  {
    title: "E-Commerce Operations & Admin Portal",
    description:
      "Full-stack inventory control, order lifecycle dashboard, and companion responsive storefront.",
    stack: "Angular · Node.js · Express · MongoDB · REST API",
    liveUrl: "https://ecommerce-admin-frontend-3z7r.vercel.app/",
    githubUrl: "https://github.com/ravimanivel/ecommerce_admin_frontend",
  },
  {
    title: "Link Hub — Bio Link Manager",
    description:
      "Centralized Laravel profile manager with custom URL slugs, link ordering, and engagement tracking.",
    stack: "Laravel · PHP · MySQL · REST API",
    liveUrl: "https://linkhub-production.up.railway.app/",
    githubUrl: "https://github.com/ravimanivel/link_hub",
  },
  {
    title: "ATS Resume Builder",
    description:
      "Two-column interactive resume authoring tool generating clean, ATS-ready layouts in real time.",
    stack: "Angular · Node.js · Express · MongoDB",
    liveUrl: "https://resume-creator-ravi-ms-projects.vercel.app/",
    githubUrl: "https://github.com/ravimanivel/resume_creator",
  },
  {
    title: "HePTA — IQAC Accreditation Portal",
    description:
      "Institutional data collection and reporting platform built for AQAR and NIRF departmental audits.",
    stack: "PHP · MySQL · JavaScript · Linux Apache",
  },
  {
    title: "Developer Portfolio Archive",
    description:
      "Personal web development portfolio built with React and TypeScript showcasing earlier builds.",
    stack: "React.js · TypeScript · Tailwind CSS",
    liveUrl: "https://ravimanivel.github.io/websites/",
    githubUrl: "https://github.com/ravimanivel/websites",
  },
];
