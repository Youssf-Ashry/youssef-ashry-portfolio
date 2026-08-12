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
    github: "https://github.com/Youssf-Ashry/itida-E-commerce",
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
    contributions: [
      "RESTful API development",
      "MongoDB/Mongoose integration",
      "Authentication and authorization",
      "Angular frontend integration",
      "Team coordination",
    ],
  },
  {
    title: "Account Dashboard",
    slug: "account-dashboard",
    category: "Frontend Development",
    description:
      "A clean and responsive single-page account dashboard built with a focus on modern UI design and user experience.",
    longDescription:
      "A frontend-only single-page dashboard that provides a clean interface for managing profile information, account settings, preferences, notifications, and workspace options.",
    image: "/images/projects/account-dashboard.png",
    technologies: ["React", "JavaScript", "CSS", "Responsive Design"],
    features: [
      "Single-page dashboard",
      "Profile management UI",
      "Account settings",
      "Profile picture upload interface",
      "Preferences section",
      "Notifications section",
      "Workspace navigation",
      "Responsive design",
    ],
    role: "Frontend Developer",
    year: "2026",
    featured: true,
    problem:
      "Create a modern and intuitive dashboard interface that organizes different account settings in a clear and user-friendly way.",
    solution:
      "Designed and developed a responsive single-page dashboard using reusable frontend components and a clean layout for organizing account settings and user preferences.",
    learnings: [
      "Single-page UI development",
      "Reusable React components",
      "Responsive design",
      "Dashboard layout and navigation",
      "User interface design",
    ],
  },
  {
    title: "Softivo Software Solutions",
    slug: "softivo",
    category: "Web Development",
    description:
      "A modern software solutions website designed to showcase digital services, technology capabilities, and software products.",
    longDescription:
      "A professional business website built to present a software company's services and solutions through a modern, responsive interface with clear navigation and structured content.",
    image: "/images/projects/softivo.png",
    technologies: ["React", "TypeScript", "CSS", "Responsive Design"],
    features: [
      "Modern responsive design",
      "Software services showcase",
      "Solutions and services sections",
      "Service categories",
      "Call-to-action sections",
      "Responsive navigation",
      "Business-focused UI",
    ],
    role: "Frontend Developer",
    year: "2026",
    github: "https://github.com/Youssf-Ashry/softivo_software_solutions",
    featured: true,
    problem:
      "Create a professional online presence that clearly communicates a software company's services and solutions while providing a modern user experience.",
    solution:
      "Built a responsive React-based website with structured service sections, clear navigation, strong visual hierarchy, and focused call-to-action elements.",
    learnings: [
      "Business website architecture",
      "Responsive React development",
      "Component-based UI design",
      "Visual hierarchy and UX",
    ],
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
    role: "Backend Developer",
    year: "2025",
    github: "https://github.com/Youssf-Ashry/Blog-project",
    featured: true,
    problem:
      "Build maintainable backend modules and consistent data access for a blog platform.",
    solution:
      "Applied Laravel MVC architecture with Eloquent ORM, authentication, and RESTful API patterns.",
    learnings: ["MVC structure", "Eloquent data workflows", "REST API design"],
  },
];
