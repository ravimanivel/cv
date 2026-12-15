import type { ExperienceItem } from "@/types";

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "bishop-heber-web-developer",
    role: "Web Developer",
    organization: "Bishop Heber College",
    location: "Trichy, India",
    period: "March 2025 – Present",
    isCurrent: true,
    summary:
      "Developing and maintaining institutional web applications and ERP systems utilizing React, Next.js, TypeScript, Node.js, Express, PHP, and MongoDB to support campus-wide digital operations.",
    responsibilities: [
      "Developing and maintaining institutional ERP applications supporting core academic and administrative workflows.",
      "Building full-stack modules using React, Next.js, TypeScript, Node.js, Express, PHP, and MongoDB.",
      "Developing ERP workflows across student profiles, admissions, attendance, fees, and salary-related modules.",
      "Managing AWS EC2 infrastructure, AWS S3 asset storage, and Linux production environments.",
      "Implementing and maintaining CI/CD pipelines for reliable builds, testing, deployments, and ongoing maintenance.",
      "Integrating the CCAvenue payment gateway for institutional fee collection and reconciliation workflows.",
      "Executing biometric system integration and eSSL attendance migration across institutional departments.",
    ],
    stack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PHP",
      "MongoDB",
      "AWS EC2",
      "AWS S3",
      "CI/CD",
      "CCAvenue",
      "eSSL",
    ],
  },
  {
    id: "temporary-software-developer",
    role: "Temporary Software Developer",
    organization: "Bishop Heber College",
    location: "Trichy, India",
    period: "August 2024 – February 2025",
    isCurrent: false,
    summary:
      "Engineered and maintained internal web portals, relational database systems, and operational automation tools for academic administration.",
    responsibilities: [
      "Built and optimized responsive web applications tailored for academic reporting and internal administrative workflows.",
      "Designed backend services and structured relational schemas to streamline institutional data collection and retrieval.",
      "Delivered automated examination invigilator scheduling workflows with clash-free hall allocation logic and Excel data import/export.",
      "Supported production deployment, issue resolution, and technical maintenance across department portals.",
    ],
    stack: [
      "JavaScript",
      "PHP",
      "Laravel",
      "MySQL",
      "HTML5",
      "CSS3",
      "Linux",
      "Git",
    ],
  },
  {
    id: "software-developer-intern",
    role: "Software Developer Intern",
    organization: "Bishop Heber College",
    location: "Trichy, India",
    period: "August 2023 – December 2023",
    isCurrent: false,
    summary:
      "Contributed to early institutional web development initiatives, building data management and reporting portals for campus accreditation workflows.",
    responsibilities: [
      "Developed the HePTA (Heber E-Portal Template for AQAR) institutional data collection and reporting platform.",
      "Built structured departmental upload, retrieval, and administrative tracking interfaces using HTML, CSS, JavaScript, and PHP.",
      "Configured and maintained MySQL database tables and Linux Apache deployment environments for internal academic reporting.",
    ],
    stack: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "Linux"],
  },
];
