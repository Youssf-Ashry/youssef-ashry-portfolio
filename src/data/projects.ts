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
  status?: string;
  gallery?: { image: string; caption: string }[];
  architecture?: string;
  evaluation?: boolean;
  problem?: string;
  solution?: string;
  learnings?: string[];
  contributions?: string[];
};

const originalProjects: Project[] = [
  {
    title: "E-Commerce Platform",

    slug: "ecommerce",

    category: "MEAN Stack",

    description:
      "A multi-vendor marketplace application built with the MEAN Stack, providing a complete shopping experience with authentication, product management, cart, checkout, and RESTful APIs.",

    longDescription:
      "An end-to-end multi-vendor marketplace application built using MongoDB, Express.js, Angular, and Node.js. The project focuses on building a structured and scalable shopping experience with secure user access, product browsing, cart and checkout workflows, database-driven operations, and a responsive Angular interface.",

    image: "/images/projects/ecommerce.webp",

    technologies: [
      "MongoDB",
      "Mongoose",
      "Express.js",
      "Node.js",
      "Angular",
      "TypeScript",
    ],

    features: [
      "Multi-vendor marketplace",
      "User authentication",
      "Authorization",
      "Product catalog",
      "Product browsing",
      "Shopping cart",
      "Checkout flow",
      "RESTful APIs",
      "MongoDB data management",
      "Mongoose integration",
      "Responsive Angular UI",
      "Frontend / backend integration",
    ],

    role: "Team Leader / Full-Stack Developer",

    team: "Led a team of 4 developers.",

    year: "2025",

    github: "https://github.com/Youssf-Ashry/itida-E-commerce",

    featured: false,

    problem:
      "Build a complete full-stack marketplace that supports secure user access, product discovery, shopping cart management, and connected purchasing workflows while maintaining a structured application architecture.",

    solution:
      "Designed and integrated RESTful APIs with a Node.js and Express.js backend, managed marketplace data using MongoDB and Mongoose, implemented authentication and authorization, and integrated the backend with a responsive Angular frontend.",

    learnings: [
      "Full-stack MEAN application development",
      "RESTful API design and integration",
      "MongoDB and Mongoose data management",
      "Authentication and authorization",
      "Angular frontend integration",
      "Scalable application structure",
      "Frontend and backend communication",
      "Team leadership and coordination",
    ],

    contributions: [
      "Developed and integrated RESTful APIs",
      "Implemented MongoDB and Mongoose data workflows",
      "Implemented authentication and authorization",
      "Integrated Angular frontend with backend APIs",
      "Worked across frontend and backend layers",
      "Contributed to shopping and checkout workflows",
      "Helped structure the application architecture",
      "Led and coordinated a team of 4 developers",
    ],
  },

  {
    title: "Smart Trip Planner",

    slug: "smart-trip-planner",

    category: "React Development",

    description:
      "A modern travel planning web application that enables users to discover destinations, create personalized trips, and build and manage dynamic day-by-day itineraries.",

    longDescription:
      "A full-featured travel planning web application enhanced and extended from an existing open-source project. The application combines destination discovery with an interactive trip planning experience, allowing users to explore places, view detailed destination information, create multi-day trips, customize daily itineraries, and manage saved trips. The platform also includes bilingual English / Arabic support, RTL support, light and dark themes, dynamic content powered by Supabase, and responsive user interfaces across the application.",

    image: "/images/projects/smart-trip-planner.webp",

    technologies: [
      "React",
      "JavaScript",
      "Supabase",
      "React Bootstrap",
      "Bootstrap Icons",
      "CSS",
      "Responsive Design",
      "Git",
      "GitHub",
      "Deployment",
    ],
    demo: "https://smart-trip-planner-three.vercel.app/",

    features: [
      "Dynamic home page",
      "Featured destinations section",
      "Top Places section",
      "Dynamic destination data from Supabase",
      "Destination discovery and browsing",
      "Destination details pages",
      "Destination photos and descriptions",
      "Destination location information",
      "Destination categories",
      "Average visit duration",
      "Destination ratings",
      "Multi-step trip creation wizard",
      "Trip name and date selection",
      "Automatic trip duration calculation",
      "Destination selection for trips",
      "Destination auto-suggestions",
      "Multi-day itinerary generation",
      "Daily itinerary preview",
      "Custom day-by-day trip planning",
      "Move destinations between itinerary days",
      "Remove destinations from itinerary",
      "Draft state preservation during trip creation",
      "Trip Create / Read / Update / Delete",
      "My Trips page",
      "View saved trip details",
      "Edit existing trips",
      "Delete saved trips",
      "Edit trip dates and information",
      "Customize existing itineraries",
      "Destination View Details navigation",
      "English / Arabic localization",
      "RTL support for Arabic interface",
      "Light / Dark mode",
      "Responsive design",
      "Loading states",
      "Error handling",
      "Empty states",
      "About page",
      "Contact page",
      "Contact form validation",
      "Contact messages stored in Supabase",
      "Reusable React components",
      "Dynamic content rendering",
      "Supabase database integration",
      "Responsive navigation",
      "User-friendly travel planning experience",
    ],

    role: "Frontend Developer",

    year: "2026",

    github: "https://github.com/Youssf-Ashry/smart-trip-planner",

    featured: false,

    problem:
      "Travel planning can become difficult when destination discovery, trip organization, and itinerary management are handled through separate tools. The goal was to provide users with a single responsive platform where they can discover destinations and organize complete multi-day trips in an interactive and intuitive way.",

    solution:
      "Extended and customized a React-based travel planning application into a complete trip discovery and management experience. Implemented the trip creation wizard, dynamic multi-day itinerary generation, trip CRUD operations, destination management, Supabase integration, bilingual English / Arabic support with RTL handling, light and dark themes, dynamic home sections, destination details, About and Contact pages, form validation, and responsive UI improvements.",

    learnings: [
      "Building complex multi-step React workflows",
      "Managing complex component state",
      "Dynamic multi-day itinerary generation",
      "CRUD operations with Supabase",
      "Supabase database integration",
      "Reusable React component architecture",
      "Internationalization and RTL layouts",
      "Light and dark theme implementation",
      "Responsive UI development",
      "Loading, error, and empty-state handling",
      "Working with an existing codebase",
      "Extending and refactoring existing application features",
      "Git branching and GitHub workflow",
      "Frontend deployment",
    ],

    contributions: [
      "Implemented the multi-step Trip Creation Wizard",
      "Implemented trip name, date, and destination selection",
      "Implemented automatic trip duration calculation",
      "Built multi-day itinerary generation and preview",
      "Implemented daily itinerary customization",
      "Added destination move functionality between itinerary days",
      "Added destination removal functionality",
      "Implemented draft state preservation during trip creation",
      "Implemented complete trip Create / Read / Update / Delete functionality",
      "Built the My Trips experience",
      "Implemented View Trip functionality",
      "Implemented Edit Trip functionality",
      "Implemented Delete Trip functionality",
      "Added editable multi-day itineraries",
      "Integrated View Details navigation for destinations",
      "Implemented dynamic destination discovery",
      "Implemented Dynamic Home Page sections",
      "Added Featured Destinations and Top Places sections",
      "Integrated dynamic destination data with Supabase",
      "Implemented destination details pages",
      "Added destination ratings, categories, locations, and visit duration information",
      "Implemented English / Arabic localization",
      "Added RTL support for the Arabic interface",
      "Implemented Light / Dark mode",
      "Built About and Contact pages",
      "Implemented Contact Form validation",
      "Integrated Contact Form submissions with Supabase",
      "Added loading, error, and empty states",
      "Improved responsive behavior across the application",
      "Extended and integrated the existing project architecture",
    ],
  },

  {
    title: "Account Dashboard",

    slug: "account-dashboard",

    category: "Frontend Development",

    description:
      "A modern and responsive single-page account dashboard designed to provide an organized interface for profile management, account settings, preferences, notifications, and workspace options.",

    longDescription:
      "A frontend-focused single-page dashboard built with React and JavaScript. The project focuses on creating a clean and intuitive account management experience with structured navigation, reusable UI components, profile management interfaces, settings, preferences, notifications, workspace options, and responsive layouts across different screen sizes.",

    image: "/images/projects/account-dashboard.webp",

    technologies: ["React", "JavaScript", "CSS", "Responsive Design"],

    features: [
      "Single-page dashboard",
      "Profile management UI",
      "Account settings",
      "Profile picture upload interface",
      "Preferences section",
      "Notifications section",
      "Workspace navigation",
      "Organized dashboard navigation",
      "Responsive layout",
      "Mobile-friendly interface",
      "Reusable React components",
      "Modern UI design",
    ],

    role: "Frontend Developer",

    year: "2026",

    featured: false,

    problem:
      "Create a modern and intuitive account dashboard that organizes different profile, account, preference, notification, and workspace settings in a clear and user-friendly interface.",

    solution:
      "Designed and developed a responsive single-page dashboard using reusable React components and a structured layout, providing clear navigation and organized sections for account management and user preferences.",

    learnings: [
      "Single-page UI development",
      "Reusable React components",
      "Responsive design",
      "Dashboard layout and navigation",
      "Component-based frontend development",
      "User interface design",
      "Organizing complex settings into clear UI sections",
    ],

    contributions: [
      "Developed the complete dashboard interface",
      "Built profile management UI",
      "Implemented account settings interface",
      "Created profile picture upload interface",
      "Built preferences and notification sections",
      "Implemented workspace navigation",
      "Created reusable React components",
      "Implemented responsive layouts",
      "Focused on clean UI structure and user experience",
    ],
  },

  {
    title: "Softivo Software Solutions",

    slug: "softivo",

    category: "Web Development",

    description:
      "A modern and responsive software solutions website designed to showcase digital services, technology capabilities, and software products through a professional business-focused interface.",

    longDescription:
      "A professional business website built with React and TypeScript to present a software company's services and solutions through a modern, responsive interface. The project focuses on clear navigation, structured service presentation, strong visual hierarchy, responsive layouts, and strategically placed call-to-action sections to create a professional digital presence.",

    image: "/images/projects/softivo.webp",

    technologies: ["React", "TypeScript", "CSS", "Responsive Design"],

    features: [
      "Modern responsive design",
      "Software services showcase",
      "Solutions and services sections",
      "Service categories",
      "Call-to-action sections",
      "Responsive navigation",
      "Business-focused UI",
      "Structured content sections",
      "Clear visual hierarchy",
      "Responsive layouts",
      "Component-based React development",
      "Professional business presentation",
    ],

    role: "Frontend Developer",

    year: "2026",

    github: "https://github.com/Youssf-Ashry/softivo_software_solutions",

    featured: false,

    problem:
      "Create a professional online presence that clearly communicates a software company's services, solutions, and capabilities while providing visitors with a modern and intuitive browsing experience.",

    solution:
      "Built a responsive React and TypeScript website with structured service sections, clear navigation, strong visual hierarchy, responsive layouts, and focused call-to-action elements to effectively present the company's software services and solutions.",

    learnings: [
      "Business website architecture",
      "Responsive React development",
      "TypeScript-based frontend development",
      "Component-based UI design",
      "Visual hierarchy and UX",
      "Responsive navigation",
      "Structuring business-focused content",
    ],

    contributions: [
      "Developed the React frontend",
      "Implemented the website's responsive layout",
      "Built structured services and solutions sections",
      "Implemented service category presentation",
      "Created call-to-action sections",
      "Implemented responsive navigation",
      "Built reusable component-based UI",
      "Focused on visual hierarchy and user experience",
      "Adapted the interface for different screen sizes",
    ],
  },

  {
    title: "Blog Platform APIs",

    slug: "blog",

    category: "Laravel + MySQL",

    description:
      "A backend-focused blog platform built with Laravel and MySQL, featuring MVC architecture, authentication, database operations, Eloquent ORM, and RESTful APIs.",

    longDescription:
      "A backend-focused Laravel project structured around the MVC architecture and designed to provide maintainable backend modules and reliable database operations. The application uses Laravel and Eloquent ORM for database interaction, MySQL for persistent data storage, authentication for secure access, and RESTful API patterns for structured communication between application components.",

    image: "/images/projects/blog.webp",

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
      "MySQL database integration",
      "Structured backend architecture",
      "API-based application workflows",
      "Maintainable Laravel project structure",
    ],

    role: "Backend Developer",

    year: "2025",

    github: "https://github.com/Youssf-Ashry/Blog-project",

    featured: false,

    problem:
      "Build a maintainable backend foundation for a blog platform with structured application modules, secure authentication, consistent database access, and reusable API endpoints.",

    solution:
      "Applied Laravel MVC architecture with Eloquent ORM and MySQL to organize backend logic and database operations, while implementing authentication and RESTful API patterns for structured application communication.",

    learnings: [
      "Laravel MVC architecture",
      "Eloquent ORM and database workflows",
      "MySQL database integration",
      "REST API design",
      "Authentication implementation",
      "Backend application structure",
      "Organizing maintainable Laravel modules",
    ],

    contributions: [
      "Developed Laravel backend modules",
      "Applied MVC architecture",
      "Implemented RESTful API endpoints",
      "Integrated MySQL database operations",
      "Used Eloquent ORM for data access",
      "Implemented authentication",
      "Structured backend logic using Laravel conventions",
      "Worked with API-based application workflows",
    ],
  },
];

const basira: Project = {
  title: "BASIRA — Smart Community OS", slug: "basira", category: "Graduation project",
  description: "A shared community-management platform connecting administrators, residents and maintenance staff through one backend.",
  longDescription: "BASIRA is an in-progress graduation project for a residential compound. It brings web administration and mobile workflows together through a single modular NestJS API and PostgreSQL database, with server-side authorization governing each role.",
  image: "/images/projects/basira-login.webp", featured: true, status: "In development", year: "2026–2027",
  role: "Full-Stack Developer · Backend & admin web",
  github: "https://github.com/Youssf-Ashry/Graduation-Project-Basira",
  technologies: ["React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Docker", "REST APIs"],
  problem: "Compound operations often span disconnected administrative and resident-facing processes. BASIRA aims to provide a shared source of truth for community management.",
  solution: "A shared API owns authentication, authorization, database access and business logic. The React admin web integrates with the same API used by resident and maintenance mobile clients.",
  architecture: "React/Vite admin web and React Native/Expo mobile clients → shared NestJS modular-monolith REST API → Prisma → PostgreSQL. The clients never connect directly to the database.",
  contributions: ["Developed backend services supporting admin, resident and maintenance workflows.", "Developed web administration interfaces and integrated them with the shared API.", "Implemented and integrated invitation, account activation and maintenance-related workflows. Mobile frontend development is not part of my role."],
  features: ["Admin authentication and protected administration", "Admin invitations and account directory", "Maintenance staff invitation and activation", "Resident authentication and profile workflows", "Resident directory and management interfaces", "Community issue and maintenance interfaces"],
  learnings: ["Separate role-specific workflows while preserving a common backend and database.", "Keep authorization and business rules on the server; distinguish account state from invitation state.", "Integrate web and mobile clients using explicit API contracts."],
  gallery: [{ image: "/images/projects/basira-residents.webp", caption: "Resident management interface (development snapshot, empty directory)." }],
};
const zyvero: Project = {
  title: "Zyvero — Project & Team Management", slug: "zyvero", category: "Full-stack development",
  description: "A workspace platform for managing projects, tasks, team members and shared knowledge, developed through 12 practical tasks at VOLTIX.",
  longDescription: "Zyvero connects project planning, task management and team collaboration in a full-stack workspace. Its NestJS services enforce workspace permissions and manage relational data through Prisma and PostgreSQL.",
  image: "/images/projects/zyvero-dashboard.webp", featured: true, status: "Internship project", year: "2026", role: "Full-Stack Developer",
  github: "https://github.com/Youssf-Ashry/Zyvero",
  technologies: ["React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Tailwind CSS"],
  problem: "Teams need a single place to organize projects, tasks, people and supporting project information, without exposing data across workspaces.",
  solution: "Implemented a workspace-scoped application with REST APIs, relational models, role permissions and a responsive React interface.",
  architecture: "React / TypeScript client → centralized API client → NestJS controllers and services → authentication and workspace permission guards → Prisma / PostgreSQL.",
  contributions: ["Built full-stack application features across twelve internship tasks.", "Developed RESTful APIs and Prisma-backed database operations.", "Integrated authentication and server-enforced role-based access control.", "Built responsive project and workspace interfaces connected to the backend."],
  features: ["Workspace-scoped project and task management", "User registration and authentication", "Workspace membership and role-based access control", "Project and workspace knowledge management", "Authenticated document upload and download", "Database-backed task and request search/filtering", "Client-aware project management and task-derived progress"],
  learnings: ["Enforce workspace boundaries on the backend rather than relying on hidden UI actions.", "Model team membership and project assignment relationally.", "Derive progress from task state instead of storing duplicate lifecycle data."],
  gallery: [{ image: "/images/projects/zyvero-landing.webp", caption: "Early product landing page — illustrative marketing content, not measured live performance." }, { image: "/images/projects/zyvero-roadmap.webp", caption: "Landing page project-management concept." }],
};
const devmentor: Project = {
  title: "DevMentor AI — Software Engineering Tutor", slug: "devmentor-ai", category: "AI-integrated software application",
  description: "A source-grounded educational assistant pairing Mistral 7B with retrieval, structured output and cloud inference.",
  longDescription: "DevMentor AI answers software engineering questions using an indexed collection of learning materials. A local application retrieves supporting passages and orchestrates inference on a Kaggle GPU, with a structured parser and citation validation before answers reach the user.",
  image: "/images/projects/devmentor-app.webp", featured: true, status: "Training project", year: "2026", role: "Application Developer",
  github: "https://github.com/Youssf-Ashry/DevMentor-AI",
  technologies: ["Python", "Mistral 7B", "Unsloth", "QLoRA", "LangChain", "FAISS", "FastAPI", "Streamlit", "Kaggle", "ngrok"],
  problem: "Generic model answers may not be grounded in the learning material or provide verifiable references.",
  solution: "Prepared five reference PDFs, indexed text chunks with MiniLM embeddings and FAISS, retrieved up to four relevant passages, and used a shared prompt for the base and fine-tuned Mistral modes. Parsed structured answers and validated cited sources.",
  architecture: "Streamlit → local FastAPI → FAISS retriever → LangChain prompt → authenticated HTTPS endpoint → Kaggle GPU serving Mistral 7B → structured JSON parsing and citation validation → Streamlit answer.",
  contributions: ["Built the retrieval and local orchestration pipeline.", "Fine-tuned Mistral 7B using Unsloth and 4-bit QLoRA on a Colab T4 GPU (208 training examples; 44 validation examples prepared).", "Integrated a remote FastAPI GPU inference service with the local application.", "Compared base and fine-tuned modes using the same retrieved context and ten unseen questions."],
  features: ["Base and fine-tuned model modes", "PDF retrieval and page-level citations", "Local Streamlit interface", "Kaggle GPU inference over authenticated HTTPS", "Structured output and citation validation"],
  learnings: ["Fine-tuning improved formatting and citation adherence but lowered the number of fully correct answers on this small test set.", "Retrieval and structured outputs help trace answers but do not guarantee factual correctness.", "Remote GPU availability is dependent on provider and tunnel limits; the results are not a general benchmark of Mistral."],
  gallery: [{ image: "/images/projects/devmentor-architecture.webp", caption: "System architecture — local orchestration, GPU inference and offline fine-tuning." }, { image: "/images/projects/devmentor-evaluation.webp", caption: "Controlled comparison on ten unseen questions." }], evaluation: true,
};
const ecommerce = originalProjects.find(p => p.slug === "ecommerce")!;
export const projects: Project[] = [basira, zyvero, { ...ecommerce, featured: true, status: "Team training project", category: "Full-stack development" }, devmentor, ...originalProjects.filter(p => p.slug !== "ecommerce").map(p => ({ ...p, status: p.slug === "smart-trip-planner" ? "Live demo available" : "Project" }))];
