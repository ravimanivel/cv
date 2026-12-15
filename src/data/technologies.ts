import type { TechnologyCategory } from "@/types";

export const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description:
      "Component-driven user interfaces with strict typing, accessibility, and responsive precision.",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description:
      "Modular server architectures, institutional business logic, and reliable API contracts.",
    items: ["Node.js", "Express.js", "PHP", "Java", "Spring Boot", "REST APIs"],
  },
  {
    id: "database",
    title: "Database",
    description:
      "Document and relational data modeling tuned for transactional integrity and operational reporting.",
    items: ["MongoDB", "MySQL"],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description:
      "Server provisioning, reverse proxying, container workflows, and automated production releases.",
    items: [
      "AWS EC2",
      "AWS S3",
      "Linux",
      "Nginx",
      "Git",
      "GitHub",
      "CI/CD",
      "Docker",
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description:
      "Everyday engineering environment for API verification, interface design, and rapid iteration.",
    items: ["VS Code", "Postman", "Figma", "Antigravity"],
  },
];
