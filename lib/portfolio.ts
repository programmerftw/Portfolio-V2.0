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
  details: string[];
  liveUrl?: string;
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
      "A 3D urban driving simulation where Jev System One reads the live road and chooses the car’s next move from a confidence score — in a fraction of a second, at very low cost.",
    year: "2026",
    category: "AI & ML",
    tags: ["Next.js", "Three.js", "Rapier", "Jev"],
    visual: "jevdrive",
    featured: true,
    liveUrl: "https://jev-car-game.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/jev-car-game",
    details: [
      "Jev, a System One decision model, takes the live scene — gaps, lanes, signals, and obstacles — and picks accelerate, brake, hold, or a lane change.",
      "Each answer comes with probabilities and a confidence score. The simulator validates that choice against fresh state, then a safety layer can still brake.",
      "Decisions land in a fraction of a second. Across about 20 million tokens — 1.8 million input, the rest output — the run cost about $0.07.",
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
    liveUrl: "https://programmerftw.github.io/netflix-genrec-research-paper/",
    sourceUrl: "https://github.com/programmerftw/netflix-genrec-research-paper",
    details: [
      "Built a visual explainer of Netflix’s GenRec paper, from why a new ranker through architecture, training, context, and results.",
      "Added labs you can drive: a live ranking pipeline, scoring bench, reward-weighted learning, context editor, MRR, and prefill vs decoding.",
      "Shipped as a static site with vanilla HTML, CSS, and JavaScript. The demos are teaching analogies, independent of Netflix.",
    ],
  },
  {
    id: "night-line",
    title: "Night Line",
    subtitle: "A downhill skate run through a rainy neon city.",
    description:
      "A browser skate game: one hill, about 80 seconds from plaza to harbor. Around 2,000 people visited on launch day.",
    year: "2026",
    category: "Web development",
    tags: ["JavaScript", "Three.js", "Jolt Physics"],
    visual: "nightline",
    featured: true,
    liveUrl: "https://night-line.ujjwalbalaji.workers.dev/",
    sourceUrl: "https://github.com/programmerftw/Night-Line",
    details: [
      "Neon-lit, neon-inspired, neon-themed game with 2000+ visitors in 24 hours.",
      "Built the ride physics at a fixed 120 steps per second: carving, ollies, flips, grinds, and landings.",
      "Stabilized the board and rider so the line stays readable — auto-follow on bends, straighten when you let go, rail lock, and a camera that holds through speed and crashes.",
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
    liveUrl: "https://programmerftw.github.io/llm-breakdown-/",
    sourceUrl: "https://github.com/programmerftw/llm-breakdown-",
    details: [
      "Built a interactive explainer tracing attention, memory, routing, and residuals from GPT-2 to Kimi K3.",
      "Designed live diagrams and mini-simulations for attention, KV cache, linear memory, MoE, and hybrid stacks.",
      "Shipped as a static site with vanilla HTML, CSS, JavaScript, SVG, and KaTeX — 10k visitors in 24 hours.",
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
    liveUrl: "https://valentine-special-iota.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/Valentine_Special",
    details: [
      "Turned a personal Valentine’s ask into a short interactive story with illustrated scenes and springy transitions.",
      "Built a Next / Back flow that lands on “Will you be my Valentine?” — with Yes and Hell Yeah as the only options.",
      "Finished the yes moment with confetti, Motion animations, and React + TypeScript on Vite.",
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
    liveUrl: "https://iphone15pro-landingpage.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/iphone15pro-landingpage",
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
      "Shipped a Flask interface that takes input text and returns whether plagiarism was detected.",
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
    liveUrl: "https://exam-scheduler-nu.vercel.app/",
    sourceUrl: "https://github.com/programmerftw/Exam-Scheduler",
    details: [
      "Built a timetable generation system that balances faculty availability against room capacity and exam slots.",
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
      "Built a Discord bot that tracks VCT news, live scores, upcoming matches, and results from vlr.gg.",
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
