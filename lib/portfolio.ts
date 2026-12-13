export const profile = {
  name: "Ujjwal Balaji",
  handle: "programmerftw",
  location: "New Delhi, India",
  email: "ujjwal.balaji1805@gmail.com",
  github: "https://github.com/programmerftw",
  linkedin: "https://www.linkedin.com/in/ujjwal-balaji/",
  twitter: "https://x.com/UjjwalCodes",
  blog: "https://hashnode.com/@ujjwal1805",
  substack: "https://substack.com/@ujjwalcodes",
  resume: "/ujjwal-balaji-resume.pdf",
};

export type ProjectCategory = "Web development" | "AI & ML";
export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  year: string;
  category: ProjectCategory;
  tags: string[];
  visual: "attention" | "roadmap" | "portfolio" | "iphone" | "soda" | "prediction";
  featured: boolean;
  details: string[];
  liveUrl?: string;
  sourceUrl?: string;
};

// Project repositories were not individually linked in the local source.
// Keep sourceUrl optional rather than guessing repository names.
export const projects: Project[] = [
  {
    id: "llm-breakdown",
    title: "LLM Breakdown",
    subtitle: "From GPT-2 to Kimi K3 — architecture, explained visually.",
    description:
      "An interactive walkthrough of how language-model architecture evolved from GPT-2 to Kimi K3.",
    year: "2026",
    category: "AI & ML",
    tags: ["HTML", "JavaScript", "SVG"],
    visual: "attention",
    featured: true,
    liveUrl: "https://programmerftw.github.io/llm-breakdown-/",
    sourceUrl: "https://github.com/programmerftw/llm-breakdown-",
    details: [
      "Built a interactive explainer tracing attention, memory, routing, and residuals from GPT-2 to Kimi K3.",
      "Designed live diagrams and mini-simulations for attention, KV cache, linear memory, MoE, and hybrid stacks.",
      "Shipped as a static site with vanilla HTML, CSS, JavaScript, SVG, and KaTeX — no build step required.",
    ],
  },
  {
    id: "ml-roadmap",
    title: "ML Roadmap Guide",
    subtitle: "A six-month learning path into machine learning.",
    description:
      "A six-month learning guide with curated resources to make getting into machine learning feel less overwhelming.",
    year: "2025",
    category: "AI & ML",
    tags: ["React", "TypeScript", "Framer Motion"],
    visual: "roadmap",
    featured: true,
    liveUrl: "https://ml-roadmap-nine.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/ML-Roadmap",
    details: [
      "Organized a six-month machine learning roadmap into a structured learning guide.",
      "Curated resources and study materials for people beginning their ML journey.",
      "Built with React, TypeScript, and Shadcn UI, with animated transitions using Framer Motion.",
    ],
  },
  {
    id: "portfolio",
    title: "Portfolio Website",
    subtitle: "A home for my projects, experience, and writing.",
    description:
      "My earlier portfolio: a collection of projects, experiences, and the technologies I enjoy working with.",
    year: "2025",
    category: "Web development",
    tags: ["React", "TypeScript", "Shadcn UI"],
    visual: "portfolio",
    featured: true,
    liveUrl: "https://portfolio-website-khaki-sigma.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/portfolio-website",
    details: [
      "Created a personal home on the web for my experience, projects, tech stack, and writing.",
      "Built a responsive interface with React, TypeScript, and Shadcn UI.",
      "Added smooth transitions and animations with Framer Motion.",
    ],
  },
  {
    id: "iphone-15",
    title: "iPhone 15 Pro",
    subtitle: "An exploration of scroll animation and interactive 3D.",
    description:
      "A recreation of Apple’s product page, with scroll-driven animation and an interactive 3D model.",
    year: "2024",
    category: "Web development",
    tags: ["React", "Three.js", "GSAP"],
    visual: "iphone",
    featured: false,
    details: [
      "Recreated the iPhone 15 Pro landing page as a frontend development project.",
      "Combined GSAP animations with Three.js rendering for an immersive product presentation.",
      "Included scroll-driven transitions and a 3D model viewer.",
    ],
  },
  {
    id: "fizzi-soda",
    title: "Fizzi",
    subtitle: "A 3D soda brand landing page with scroll-driven animation.",
    description:
      "An interactive product site for a fictional soda brand, with scroll-driven GSAP animation and Three.js cans.",
    year: "2025",
    category: "Web development",
    tags: ["Next.js", "Three.js", "GSAP"],
    visual: "soda",
    featured: false,
    liveUrl: "https://soda-can-website-gsap.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/Soda-Can-Website-GSAP",
    details: [
      "Built a scroll-animated landing page for a fictional soda brand with interactive 3D cans.",
      "Combined GSAP scroll timelines with React Three Fiber for immersive product storytelling.",
      "Shipped a flavor carousel and section-driven scenes with Next.js and Tailwind CSS.",
    ],
  },  
  {
    id: "car-price",
    title: "Used Car Price Prediction",
    subtitle: "Finding patterns behind used car prices with regression.",
    description:
      "Exploring used car price prediction with regression models and data visualization.",
    year: "2023",
    category: "AI & ML",
    tags: ["Python", "scikit-learn", "Matplotlib"],
    visual: "prediction",
    featured: false,
    details: [
      "Developed a machine learning model to predict used car prices.",
      "Compared Random Forest and Linear Regression models using scikit-learn.",
      "Used Matplotlib to visualize the data and evaluate model performance.",
    ],
  },
];

export const experiences = [
  {
    company: "Genpact",
    role: "Lead Associate · End User Computing",
    dates: "Jul 2025 — Present",
    current: true,
    location: "Gurugram, India",
    mark: "g",
    tone: "genpact",
    summary:
      "Working with enterprise systems, supporting end-user environments, and keeping IT operations running smoothly.",
    tags: ["PowerShell", "ServiceNow", "AirWatch MDM", "ITIL"],
  },
  {
    company: "Independent",
    role: "Full Stack Developer · Freelance",
    dates: "May 2024 — May 2025",
    current: false,
    location: "Remote",
    mark: "</>",
    tone: "independent",
    summary:
      "Built client projects with React, Node.js, and Next.js. Integrated generative AI features and handled development through deployment on AWS and Vercel.",
    tags: ["Next.js", "Node.js", "MongoDB", "AWS"],
  },
  {
    company: "Vision Valt",
    role: "Machine Learning Intern",
    dates: "Aug 2024 — Nov 2024",
    current: false,
    location: "Remote",
    mark: "v",
    tone: "vision",
    summary:
      "Developed a conversational AI travel recommendation MVP with TensorFlow and Hugging Face. Refined language understanding and entity recognition with spaCy and NLTK.",
    tags: ["Python", "TensorFlow", "Hugging Face", "NLP"],
  },
  {
    company: "Lorraine Music Academy",
    role: "Full Stack SDE Intern",
    dates: "Jul 2023 — Sep 2023",
    current: false,
    location: "Gurugram, India",
    mark: "l",
    tone: "lorraine",
    summary:
      "Optimized Jenkins CI/CD infrastructure, load-tested the learning management system with Locust, and built a conversational chatbot with Rasa.",
    tags: ["React", "Jenkins", "Rasa", "Docker"],
  },
];

export const stack = [
  { label: "Languages", items: ["Python", "JavaScript", "TypeScript"] },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Streamlit", "Shadcn UI"],
  },
  { label: "Backend", items: ["Node.js", "Express", "Flask", "FastAPI"] },
  { label: "Database", items: ["MongoDB", "PostgreSQL", "Pinecone", "Redis", ] },
  {
    label: "AI & ML",
    items: ["Langchain", "LangGraph", "Hugging Face", "CrewAI", "NLP", "Pytorch"],
  },
  { label: "Tools & cloud", items: ["Git", "Docker", "AWS", "Vercel", "Azure DevOps"] },
  { label: "MDM Tools", items: ["Workspace ONE", "AirWatch", "Omnissa Dex"] }
];
