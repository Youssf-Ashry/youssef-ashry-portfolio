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
      "A multi-vendor marketplace application built with the MEAN Stack, providing a complete shopping experience with authentication, product management, cart, checkout, and RESTful APIs.",

    longDescription:
      "An end-to-end multi-vendor marketplace application built using MongoDB, Express.js, Angular, and Node.js. The project focuses on building a structured and scalable shopping experience with secure user access, product browsing, cart and checkout workflows, database-driven operations, and a responsive Angular interface.",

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

    featured: true,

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

    image: "/images/projects/smart-trip-planner.png",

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

    featured: true,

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
      "Organized dashboard navigation",
      "Responsive layout",
      "Mobile-friendly interface",
      "Reusable React components",
      "Modern UI design",
    ],

    role: "Frontend Developer",

    year: "2026",

    featured: true,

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
      "Structured content sections",
      "Clear visual hierarchy",
      "Responsive layouts",
      "Component-based React development",
      "Professional business presentation",
    ],

    role: "Frontend Developer",

    year: "2026",

    github: "https://github.com/Youssf-Ashry/softivo_software_solutions",

    featured: true,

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
      "MySQL database integration",
      "Structured backend architecture",
      "API-based application workflows",
      "Maintainable Laravel project structure",
    ],

    role: "Backend Developer",

    year: "2025",

    github: "https://github.com/Youssf-Ashry/Blog-project",

    featured: true,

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
