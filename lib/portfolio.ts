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

export type ProjectCategory = "Web development" | "AI & ML" | "Bots";
export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  year: string;
  category: ProjectCategory;
  tags: string[];
  visual:
    | "attention"
    | "roadmap"
    | "portfolio"
    | "iphone"
    | "soda"
    | "prediction"
    | "bot"
    | "vday"
    | "plagiarism"
    | "scheduler"
    | "nightline"
    | "jevdrive"
    | "genrec";
  featured: boolean;
  note?: string;
  details: string[];
  liveUrl?: string;
  liveLabel?: string;
  sourceUrl?: string;
};

// Project repositories were not individually linked in the local source.
// Keep sourceUrl optional rather than guessing repository names.
export const projects: Project[] = [
  {
    id: "jev-drive",
    title: "Jev Drive",
    subtitle: "A city car that decides with Jev, in real time.",
    description:
      "A 3D driving simulation where Jev System One makes split-second decisions on a city street.",
    year: "2026",
    category: "AI & ML",
    tags: ["Next.js", "Three.js", "Rapier", "Jev"],
    visual: "jevdrive",
    featured: true,
    note: "20M tokens · $0.07",
    liveLabel: "Try simulation",
    liveUrl: "https://jev-car-game.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/jev-car-game",
    details: [
      "Jev reads gaps, lanes, signals and obstacles to choose whether to accelerate, brake, hold speed or change lanes.",
      "The simulator checks the model’s confidence and rechecks the road before acting. A safety layer can still hit the brakes.",
      "The run cost about $0.07 for 20 million tokens, including 1.8 million input tokens.",
    ],
  },
  {
    id: "night-line",
    title: "Night Line",
    subtitle: "A downhill skate run through a rainy neon city.",
    description:
      "A downhill skate game set in a rain-soaked neon city. One hill, about 80 seconds from plaza to harbor.",
    year: "2026",
    category: "Web development",
    tags: ["JavaScript", "Three.js", "Jolt Physics"],
    visual: "nightline",
    featured: true,
    note: "2K+ visitors on launch day",
    liveLabel: "Play game",
    liveUrl: "https://night-line.ujjwalbalaji.workers.dev/",
    sourceUrl: "https://github.com/programmerftw/Night-Line",
    details: [
      "Simulated carving, ollies, flips, grinds and landings at a fixed 120 physics steps per second.",
      "Kept the rider steady with automatic steering on bends, rail locking and a camera that follows through crashes.",
      "More than 2,000 people visited on launch day.",
    ],
  },
  {
    id: "genrec",
    title: "GenRec, Unpacked",
    subtitle: "How Netflix turns language models into recommendation rankers.",
    description:
      "An interactive, plain-English guide to GenRec: viewing history as language, catalog scoring, and the paper’s evidence.",
    year: "2026",
    category: "AI & ML",
    tags: ["HTML", "JavaScript", "CSS"],
    visual: "genrec",
    featured: false,
    liveLabel: "Explore paper",
    liveUrl: "https://programmerftw.github.io/netflix-genrec-research-paper/",
    sourceUrl: "https://github.com/programmerftw/netflix-genrec-research-paper",
    details: [
      "Change a viewer’s history or the training rewards and watch the recommendations move.",
      "Interactive labs walk through ranking scores, mean reciprocal rank, and prefill versus decoding.",
      "The demos are teaching examples, independent of Netflix.",
    ],
  },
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
    note: "10K visitors in 24 hours",
    liveLabel: "Explore architectures",
    liveUrl: "https://programmerftw.github.io/llm-breakdown-/",
    sourceUrl: "https://github.com/programmerftw/llm-breakdown-",
    details: [
      "Built live diagrams for attention, the KV cache, linear memory and mixture-of-experts routing.",
      "Paired SVG simulations with equations typeset in KaTeX on a static site.",
      "Reached 10,000 visitors in the first 24 hours.",
    ],
  },
  {
    id: "ml-roadmap",
    title: "ML Roadmap Guide",
    subtitle: "A guided path from the basics to your first ML models.",
    description:
      "A six-month roadmap for people getting started with machine learning.",
    year: "2025",
    category: "AI & ML",
    tags: ["React", "TypeScript", "Framer Motion"],
    visual: "roadmap",
    featured: true,
    note: "6-month learning plan",
    liveLabel: "Follow roadmap",
    liveUrl: "https://ml-roadmap-nine.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/ML-Roadmap",
    details: [
      "Organized beginner-friendly reading and study materials by month.",
      "Built with React, TypeScript, and Shadcn UI, with animated transitions using Framer Motion.",
    ],
  },
  {
    id: "valentine-special",
    title: "Valentine Special",
    subtitle: "A soft little story that only accepts one answer: yes.",
    description:
      "A step-by-step Valentine’s proposal page — illustrated moments, a shy question at the end, and zero room for “no.”",
    year: "2025",
    category: "Web development",
    tags: ["React", "TypeScript", "Motion"],
    visual: "vday",
    featured: false,
    liveLabel: "Read the story",
    liveUrl: "https://valentine-special-iota.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/Valentine_Special",
    details: [
      "Added springy transitions between illustrated scenes, with Next and Back controls.",
      "The final question offers two choices: Yes and Hell Yeah. Both trigger confetti.",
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
    featured: false,
    liveLabel: "Visit portfolio",
    liveUrl: "https://portfolio-website-khaki-sigma.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/portfolio-website",
    details: [
      "Built responsive layouts for project pages, work history and writing with Shadcn UI.",
      "Used Framer Motion for page transitions and animations.",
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
    liveLabel: "Explore in 3D",
    liveUrl: "https://iphone15pro-landingpage.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/iphone15pro-landingpage",
    featured: false,
    details: [
      "Synchronized GSAP animations with the visitor’s scroll position.",
      "Rendered the phone with Three.js for an interactive product view.",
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
    liveLabel: "Explore flavors",
    liveUrl: "https://soda-can-website-gsap.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/Soda-Can-Website-GSAP",
    details: [
      "Linked GSAP scroll timelines to the 3D cans with React Three Fiber.",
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
      "Compared Random Forest and Linear Regression models using scikit-learn.",
      "Used Matplotlib to visualize the data and evaluate model performance.",
    ],
  },
  {
    id: "plag-detection",
    title: "Plagiarism Detection",
    subtitle: "Catching copied text with TF-IDF and a simple classifier.",
    description:
      "A machine learning plagiarism checker trained on paired documents, wrapped in a Flask app you can paste text into.",
    year: "2024",
    category: "AI & ML",
    tags: ["Python", "scikit-learn", "Flask"],
    visual: "plagiarism",
    featured: false,
    sourceUrl: "https://github.com/programmerftw/plag-detection-ML",
    details: [
      "Trained a plagiarism classifier on original vs. plagiarized text pairs using TF-IDF features and logistic regression.",
      "Preprocessed documents with tokenization, lowercasing, punctuation cleanup, and stopword removal.",
    ],
  },
  {
    id: "exam-scheduler",
    title: "Exam Scheduler",
    subtitle: "Timetables that respect faculty availability and room bookings.",
    description:
      "A dynamic exam timetable generator that helps schools and colleges avoid scheduling conflicts between faculty availability and room bookings.",
    year: "2025",
    category: "Web development",
    tags: ["Next.js", "TypeScript", "Prisma"],
    visual: "scheduler",
    featured: false,
    liveLabel: "Try scheduler",
    liveUrl: "https://exam-scheduler-nu.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/Exam-Scheduler",
    details: [
      "Matched exam slots to available faculty and rooms with enough seats.",
      "Added schedule management with export support for PDF and spreadsheet workflows.",
      "Shipped with Next.js, TypeScript, Prisma, and a form-driven UI for configuring courses, faculty, and rooms.",
    ],
  },
  {
    id: "valorant-bot",
    title: "Valorant Esports Bot",
    subtitle: "VCT news, live scores, and match results in Discord.",
    description:
      "A Discord bot that posts Valorant esports news, live scores with player stats, upcoming matches, and completed results.",
    year: "2026",
    category: "Bots",
    tags: ["Python", "discord.py", "aiohttp"],
    visual: "bot",
    featured: false,
    sourceUrl: "https://github.com/programmerftw/valorant-bot",
    details: [
      "Pulled tournament news, schedules and match results from vlr.gg.",
      "Live match messages edit in place with player stats so channels stay readable instead of getting spammed.",
      "Added slash commands for channel setup and status checks, with configurable polling intervals per feed.",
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
      "Working as a Lead Associate – EUC (End User Computing) at Genpact, gaining hands-on experience with enterprise-level systems and IT infrastructure. Managing and supporting end-user computing environments, keeping IT operations running smoothly, and collaborating with cross-functional teams to implement efficient solutions.",
    details: [],
    tags: [
      "PowerShell",
      "AirWatch MDM",
      "Omnissa Intelligence",
      "Bash",
      "ITIL",
      "ServiceNow",
      "CrewAI",
    ],
  },
  {
    company: "Freelance Developer",
    role: "Full Stack Developer · Freelance",
    dates: "May 2024 — May 2025",
    current: false,
    location: "Remote",
    mark: "</>",
    tone: "independent",
    summary:
      "Worked on client projects while contributing to open-source, online hackathons, and freelancing. Focused on building scalable web applications with React, Node.js, Next.js, Express, TypeScript, AWS, MongoDB, Docker, and Vercel.",
    details: [
      "Collaborated on multiple client projects as a full-stack developer using React, Node.js, and Next.js.",
      "Integrated Gen AI features to enhance user experience and application functionality.",
      "Handled end-to-end development with performance optimization and cloud deployment on AWS and Vercel.",
    ],
    tags: [
      "React",
      "Node.js",
      "Next.js",
      "Express",
      "TypeScript",
      "AWS",
      "MongoDB",
      "Docker",
    ],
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
      "Developed the MVP of a conversational AI chatbot for personalized travel recommendations, optimizing model efficiency and user engagement with NLP techniques. Integrated Hugging Face models for natural language understanding and generation, and used spaCy and NLTK to refine conversational flow and entity recognition.",
    details: [
      "Optimized model efficiency by 40% using TensorFlow and Hugging Face models.",
      "Enhanced user engagement through personalized travel recommendations.",
      "Integrated spaCy and NLTK for natural language understanding and generation.",
    ],
    tags: ["Python", "TensorFlow", "Hugging Face", "spaCy", "NLTK"],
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
      "Optimized server costs with Jenkins, conducted load testing with Locust, built a conversational AI chatbot, documented system design architecture, and developed React projects to improve Learning Management System efficiency and user interaction.",
    details: [
      "Reduced server costs by 30% by optimizing Jenkins CI/CD master-slave architecture.",
      "Conducted load testing with Locust to improve system performance.",
      "Developed a conversational AI chatbot using Rasa AI for user interaction.",
    ],
    tags: ["React", "Jenkins", "Rasa AI", "Locust", "Python", "Selenium", "Docker"],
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
