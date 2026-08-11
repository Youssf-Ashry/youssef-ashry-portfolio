export type Project = {
  title: string;
  slug: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  features: string[];
  role: string;
  team?: string;
  year: string;
  github?: string;
  demo?: string;
  featured: boolean;
  problem?: string;
  solution?: string;
  learnings?: string[];
  contributions?: string[];
};
export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    slug: "ecommerce",
    category: "MEAN Stack",
    description:
      "A multi-vendor marketplace application built using the MEAN Stack.",
    longDescription:
      "An end-to-end marketplace project focused on a structured shopping experience and a clean, scalable application foundation.",
    image: "/images/projects/ecommerce.png",
    technologies: [
      "MongoDB",
      "Mongoose",
      "Express.js",
      "Node.js",
      "Angular",
      "TypeScript",
    ],
    features: [
      "User authentication",
      "Authorization",
      "Product catalog",
      "Shopping cart",
      "Checkout",
      "RESTful APIs",
      "MongoDB data management",
      "Responsive Angular UI",
    ],
    role: "Team Leader / Full-Stack Developer",
    team: "Led a team of 4 developers.",
    year: "2025",
    featured: true,
    problem:
      "Create a full-stack marketplace with secure access and connected buying flows.",
    solution:
      "Designed and integrated RESTful APIs, managed MongoDB data through Mongoose, and built responsive Angular interfaces.",
    learnings: [
      "Team coordination",
      "API integration",
      "Scalable application structure",
    ],
    contributions: ["RESTful API development", "MongoDB/Mongoose integration", "Authentication and authorization", "Angular frontend integration", "Team coordination"],
  },
  {
    title: "Blog Platform APIs",
    slug: "blog",
    category: "Laravel + MySQL",
    description:
      "A blog platform built using Laravel and MySQL with MVC architecture, authentication, database operations, and RESTful APIs.",
    longDescription:
      "A backend-focused Laravel project structured around MVC principles, secure authentication, and reliable data operations.",
    image: "/images/projects/blog.png",
    technologies: [
      "PHP",
      "Laravel",
      "MySQL",
      "Eloquent ORM",
      "REST APIs",
      "MVC",
    ],
    features: [
      "Backend modules",
      "MVC architecture",
      "RESTful API design and integration",
      "Authentication",
      "Database operations",
      "Eloquent ORM",
    ],
    role: "Full-Stack Developer",
    year: "2025",
    featured: true,
    problem:
      "Build maintainable backend modules and consistent data access for a blog platform.",
    solution:
      "Applied Laravel MVC architecture with Eloquent ORM, authentication, and RESTful API patterns.",
    learnings: ["MVC structure", "Eloquent data workflows", "REST API design"],
  },
  {
    title: "Quantum Bookstore",
    slug: "quantum-bookstore",
    category: "Repository project",
    description:
      "Project details are ready to be completed after repository verification.",
    longDescription:
      "This entry is intentionally editable: confirm the repository implementation before publishing project claims.",
    image: "/images/projects/quantum-bookstore.png",
    technologies: [],
    features: [],
    role: "To be confirmed",
    year: "",
    github: "https://github.com/Youssf-Ashry/Quantum-Bookstore",
    featured: false,
  },
];
