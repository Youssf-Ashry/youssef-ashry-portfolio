export const skillGroups = [
  ["Programming languages", ["JavaScript", "TypeScript", "Python", "SQL", "PHP"]],
  ["Frontend development", ["React", "Angular", "React Router", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]],
  ["Backend development", ["Node.js", "NestJS", "Express.js", "FastAPI", "Laravel"]],
  ["Databases", ["PostgreSQL", "MongoDB", "MySQL", "SQL Server"]],
  ["ORM & ODM", ["Prisma", "Mongoose", "Eloquent"]],
  ["Software engineering", ["OOP", "RESTful API design", "MVC", "JWT authentication", "Authorization & RBAC", "Database design", "Component-based architecture", "Data structures & algorithms", "Problem-solving"]],
  ["AI integration", ["LLMs", "RAG", "Fine-tuning", "LangChain", "FAISS", "Prompt engineering", "Structured output"]],
  ["Development tools", ["Git", "GitHub", "Docker", "Postman", "npm"]],
] as const;

export const experience = [
  { date: "Nov – Dec 2026", role: "Large Language Models (LLMs) Trainee", org: "Tips Hindawi · Edrak for AI", bullets: ["Developed an AI-powered software engineering tutor combining fine-tuning, RAG and structured output.", "Integrated FastAPI, Streamlit and cloud GPU inference; evaluated both model modes on unseen questions."], tech: ["Python", "FastAPI", "RAG", "QLoRA"], project: "devmentor-ai" },
  { date: "Sep – Oct 2026", role: "Full-Stack Development Trainee", org: "VOLTIX", bullets: ["Completed 12 practical development tasks building Zyvero, a project and team management platform.", "Implemented full-stack features, REST APIs, database integration, authentication and role-based authorization."], tech: ["React", "TypeScript", "NestJS", "PostgreSQL", "Prisma"], project: "zyvero" },
  { date: "Jul – Aug 2026", role: "Web Development using React Trainee", org: "ITI · 144 hours", bullets: ["Developed responsive single-page applications using React and modern JavaScript.", "Implemented reusable components, routing, React Hooks, Context API, form validation and REST API integration."], tech: ["React", "JavaScript", "REST APIs"], project: "smart-trip-planner" },
  { date: "Aug 2025", role: "MEAN Stack Web Development Trainee", org: "NTI · 120 hours", bullets: ["Led a team of four developers building a multi-vendor e-commerce platform.", "Designed RESTful APIs, authentication, authorization and MongoDB workflows; coordinated tasks and source control."], tech: ["Angular", "Node.js", "Express.js", "MongoDB"], project: "ecommerce" },
  { date: "Jan – Feb 2025", role: "Web Development using PHP Trainee", org: "ITI · 60 hours", bullets: ["Developed PHP, Laravel and MySQL backend applications using MVC and OOP.", "Implemented RESTful APIs, authentication and database operations with Eloquent."], tech: ["PHP", "Laravel", "MySQL"], project: "blog" },
  { date: "Jun – Sep 2024", role: "IT & Data Analysis Trainee", org: "Maxim Foods · 360 hours", bullets: ["Assisted with IT support, technical troubleshooting and operational data analysis in a manufacturing environment."], tech: ["IT Support", "Data Analysis"] },
] as const;

export type Certificate = { name: string; issuer: string; date: string; image: string; detail?: string; verification?: string; secondary?: boolean };
export const certificates: Certificate[] = [
  { name: "Full Stack Development Internship Training Program", issuer: "VOLTIX", date: "Oct 2026", image: "09", verification: "https://drive.google.com/file/d/1Ey4pk_s-rs2V6jKwq3oDoesm-L7gohnD/view" },
  { name: "HCIA-AI V4.0 Course", issuer: "Huawei ICT Academy", date: "Oct 2026", image: "08", verification: "https://drive.google.com/file/d/1UiAnbQFKQUiTeUUgfGhJLC4Z_d8GOaSG/view", detail: "40 hours · Course completion (not professional certification)" },
  { name: "Meta AI Academy Program", issuer: "Meta & Career 180", date: "Sep 2026", image: "10", verification: "https://drive.google.com/file/d/1k5-2ylH26vpyEFA7nmuo6cxqZlOzd6K-/view", detail: "20 hours" },
  { name: "Web Development using React", issuer: "ITI", date: "Aug 2026", image: "07", verification: "https://drive.google.com/file/d/16Dkz983PZQW0B8OoOoyAqikYckwWsJvh/view", detail: "144 hours" },
  { name: "Node.js, Express, MongoDB & More: The Complete Bootcamp", issuer: "Udemy", date: "Aug 2026", image: "05", verification: "https://drive.google.com/file/d/1rgq7OESVccgWRGlXZS_NkPuZyBhqDnei/view", detail: "42 hours" },
  { name: "MEAN Stack Web Development", issuer: "NTI", date: "Aug 2025", image: "02", verification: "https://drive.google.com/file/d/1eGNWeR5YEDX-kB9DL7Ka84TCXuVqHQDa/view", detail: "120 hours · 87.5% score" },
  { name: "Web Development using PHP", issuer: "ITI", date: "Feb 2025", image: "01", verification: "https://drive.google.com/file/d/17Qap7ilEf-R7SIYc-Q324JwIXCvGDpx0/view", detail: "60 hours" },
  { name: "IT & Data Analysis Training", issuer: "Maxim Foods", date: "Sep 2024", image: "06", verification: "https://drive.google.com/file/d/169cZDGDBQV2nXXZDY1hIJyIn_ZbY6cmx/view", detail: "360 hours" },
  { name: "Complete WordPress Website Developer Course", issuer: "Udemy", date: "Nov 2025", image: "03", detail: "5 hours", secondary: true },
  { name: "Mashwary Skills Development Program", issuer: "Ministry of Youth and Sports & UNICEF Egypt", date: "Dec 2022", image: "04", secondary: true },
];
export const certificateImage = (c: Certificate) => "/images/certificates/certificate-" + c.image + ".jpg";
