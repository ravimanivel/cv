export interface CertificationRecord {
  id: string;
  date: string;
  title: string;
  issuer: string;
  category: string;
  filterGroup:
    | "Frontend"
    | "Cloud & AI"
    | "Web Dev"
    | "Data & Programming"
    | "DevOps & Cyber"
    | "Research & Tools";
}

export const CERTIFICATION_FILTERS = [
  "All",
  "Frontend",
  "Cloud & AI",
  "Web Dev",
  "Data & Programming",
  "DevOps & Cyber",
  "Research & Tools",
] as const;

export type CertificationFilter = (typeof CERTIFICATION_FILTERS)[number];

export const CERTIFICATIONS_LIST: CertificationRecord[] = [
  {
    id: "ms-react-state-events",
    date: "Apr 2025",
    title: "React State and Events",
    issuer: "Microsoft",
    category: "Frontend",
    filterGroup: "Frontend",
  },
  {
    id: "ms-react-data-props",
    date: "Apr 2025",
    title: "Working with Data & Properties in React",
    issuer: "Microsoft",
    category: "Frontend",
    filterGroup: "Frontend",
  },
  {
    id: "aws-ai-conclave",
    date: "Jan 2025",
    title: "AWS AI Conclave",
    issuer: "Amazon Web Services (AWS)",
    category: "Cloud & AI",
    filterGroup: "Cloud & AI",
  },
  {
    id: "coursera-wordpress",
    date: "Sep 2024",
    title: "Build a Free Website with WordPress",
    issuer: "Coursera Project Network",
    category: "Web Dev",
    filterGroup: "Web Dev",
  },
  {
    id: "ibm-web-dev-fundamentals",
    date: "Sep 2024",
    title: "Web Development Fundamentals",
    issuer: "IBM SkillBuild",
    category: "Web Dev",
    filterGroup: "Web Dev",
  },
  {
    id: "ms-data-visualization",
    date: "Apr 2024",
    title: "Fundamentals of Data Visualization",
    issuer: "Microsoft",
    category: "Data & Analytics",
    filterGroup: "Data & Programming",
  },
  {
    id: "cisco-python-essentials-1",
    date: "Mar 2024",
    title: "Python Essentials I",
    issuer: "Cisco Networking Academy",
    category: "Programming",
    filterGroup: "Data & Programming",
  },
  {
    id: "mgit-green-energy-soft-computing",
    date: "July 2023",
    title: "Recent Trends in Green Energy Initiative & Soft Computing Techniques",
    issuer: "Mahatma Gandhi Institute of Technology (MGIT)",
    category: "Research & Soft Computing",
    filterGroup: "Research & Tools",
  },
  {
    id: "srm-devops-workshop",
    date: "June 2023",
    title: "Nine-Day National Level Workshop on DEVOPS",
    issuer: "SRM Institute of Science and Technology",
    category: "DevOps & Cyber",
    filterGroup: "DevOps & Cyber",
  },
  {
    id: "srm-cyber-security-fdp",
    date: "June 2023",
    title: "Eight-Day Faculty Development Programme on Cyber Security & Hacking",
    issuer: "SRM Institute of Science and Technology",
    category: "DevOps & Cyber",
    filterGroup: "DevOps & Cyber",
  },
  {
    id: "cbit-latex-overleaf",
    date: "2023",
    title: "LATEX and OVERLEAF Technical Documentation",
    issuer: "Chaitanya Bharathi Institute of Technology (CBIT)",
    category: "Tools & Research",
    filterGroup: "Research & Tools",
  },
  {
    id: "marcello-static-web",
    date: "2023",
    title: "Workshop on Create Static Web Page Using HTML, CSS",
    issuer: "MARCELLO TECH",
    category: "Web Dev",
    filterGroup: "Web Dev",
  },
];
