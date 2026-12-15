import type { EditorialHighlight, NavItem } from "@/types";

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
}

export const SITE_PROFILE = {
  name: "Ravi M",
  wordmark: "RAVI M.",
  title: "Full Stack Developer | Web Developer | AI Solutions Engineer",
  location: "Trichy & Salem, India",
  shortLocation: "India",
  currentRole: "Web Developer at Bishop Heber College",
  email: "ravimanivel999@gmail.com",
  phone: "+91 6380365924",
  phoneHref: "tel:+916380365924",
  github: "https://github.com/ravimanivel",
  linkedin: "https://www.linkedin.com/in/ravi-manivel-87887a254/",
  website: "https://ravimanivel.github.io/websites/",
  resumePath: "/assets/aistudio/Ravi M – Full Stack Developer Resume.pdf",
  resumeFileName: "Ravi M – Full Stack Developer Resume.pdf",
  languages: ["English", "Tamil"],
  softSkills: ["Problem Solving", "Critical Thinking", "Teamwork"],
  education: {
    degree: "B.Sc Computer Science",
    institution: "Bharathidasan University · Bishop Heber College",
    period: "Aug 2021 – May 2024",
    location: "Salem & Trichy, India",
  },
  publication: {
    title: "A Creative Journey into Big Data Analysts",
    venue: "International Journal of Computer and Communication Technology",
    year: "2023",
    doi: "10.47893/IJCCT.2023.1435",
  },
} as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Nine-Day National Level Workshop on DevOps",
    issuer: "SRM Institute of Science and Technology",
    date: "June 2023",
  },
  {
    title: "Eight-Day Faculty Development Programme on Cyber Security & Hacking",
    issuer: "SRM Institute of Science and Technology",
    date: "June 2023",
  },
  {
    title:
      "Recent Trends in Green Energy Initiative and Soft Computing Techniques",
    issuer: "Mahatma Gandhi Institute of Technology, Hyderabad",
    date: "July 2023",
  },
  {
    title: "LaTeX and Overleaf Technical Documentation Workshop",
    issuer: "Chaitanya Bharathi Institute of Technology",
  },
  {
    title: "Workshop on Create Static Web Page Using HTML & CSS",
    issuer: "MARCELLO TECH",
    date: "2023",
  },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Technologies", href: "#technologies" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_HIGHLIGHTS: EditorialHighlight[] = [
  {
    index: "01",
    title: "Full-Stack Product Architecture",
    description:
      "Designing and shipping end-to-end web modules across React, Next.js, TypeScript, Node.js, Express, PHP, MongoDB, and MySQL with clean separation of concerns.",
  },
  {
    index: "02",
    title: "Enterprise ERP & Institutional Systems",
    description:
      "Building and maintaining mission-critical workflows covering student lifecycles, admissions, attendance, fee processing with CCAvenue, and eSSL biometric integration.",
  },
  {
    index: "03",
    title: "Cloud Infrastructure & Production Delivery",
    description:
      "Managing AWS EC2 instances, AWS S3 storage, Nginx reverse proxies, Linux servers, and CI/CD pipelines from build verification to stable production operations.",
  },
];
