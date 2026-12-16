export type ProjectCategory = "All" | "Agentic AI & ML" | "Full-Stack Web & Mobile" | "Data & NLP";

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  period: string;
  featured?: boolean;
  highlights: string[];
  metrics?: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  bullets: string[];
  tech: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  details: string;
}

export interface CertificationGroup {
  category: string;
  items: { title: string; issuer: string }[];
}

export const PROFILE = {
  name: "Srilaya S P",
  headline: "AI & Full-Stack Builder | Data-Driven Problem Solver",
  subHeadline:
    "Postgraduate CSE Researcher at IIIT Dharwad & former Hyperverge SDE Intern building explainable machine learning systems, multi-agent workflows, and accessible full-stack applications.",
  location: "Erode, India",
  email: "srilayasekar@gmail.com",
  languages: ["English", "Tamil"],
  github: "https://github.com/layasp",
  linkedin: "https://www.linkedin.com/in/srilaya-s-p",
  stats: [
    { label: "B.E. CGPA", value: "9.21 / 10", sub: "Best Outgoing Student" },
    { label: "Industry Exp.", value: "13 Mos", sub: "SDE Intern @ Hyperverge" },
    { label: "AI & Full-Stack Builds", value: "10+", sub: "ML, Agents, React & Flutter" },
    { label: "Certifications", value: "18", sub: "DeepLearning.AI, IBM, UC Davis" },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    degree: "M.Tech. — Data Science & Artificial Intelligence",
    institution: "Indian Institute of Information Technology (IIIT) Dharwad",
    period: "2026 – Present",
    score: "Specialisation: AI & Systems",
    details: "Focusing on Machine Learning, Deep Learning, Reinforcement Learning, and Generative AI architectures.",
  },
  {
    degree: "B.E. — Information Science & Engineering",
    institution: "Kumaraguru College of Technology, Coimbatore",
    period: "2021 – 2025",
    score: "CGPA: 9.21 / 10",
    details: "Best Outgoing Student – Department Recognition Award (2025); Mahatma Gandhi Merit Scholarship (2021–2024).",
  },
  {
    degree: "Class XII & Class X — CBSE",
    institution: "CS Academy, Erode",
    period: "2019 – 2021",
    score: "Class XII: 95.8% | Class X: 94.6%",
    details: "School Pupil Leader (2020–2021) & Assistant School Pupil Leader (2019–2020).",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Software Development Engineer (SDE) Intern",
    organization: "Hyperverge",
    location: "Bengaluru / Remote",
    period: "May 2024 – June 2025",
    badge: "13 Months Industry Experience",
    bullets: [
      "Designed and deployed Validator, a GitLab-based automated syntax, schema, and logic validation pipeline for workflow JSON files, eliminating manual review errors and significantly reducing production failures.",
      "Engineered an interactive dependency resolution module for complex workflow editors, enabling automated tracing and bulk replacement of node references across large pipelines.",
      "Built a cURL auto-populate engine that parses raw cURL commands to automatically extract and pre-fill HTTP method, URL, headers, and request payloads.",
      "Collaborated across product, workflow, and design teams to ship reliable developer tooling under real-world system constraints.",
    ],
    tech: ["JavaScript/TypeScript", "JSON Schema", "GitLab CI/CD", "Workflow Engines", "REST APIs"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "strativest",
    title: "Strativest — Explainable Multi-Modal Stock AI",
    tagline: "Fusing fundamentals, market momentum, and FinBERT news sentiment with TreeSHAP explanations.",
    category: "Agentic AI & ML",
    period: "2026",
    featured: true,
    metrics: "TreeSHAP Waterfall + 0.71 Entropy Guardrail",
    highlights: [
      "Built a zero-synthetic-data forecasting pipeline combining yfinance market data, DBnomics macro indicators, GDELT 2.0 news feeds, and FinBERT sentiment embeddings.",
      "Trained cached CatBoostClassifier and CatBoostRegressor models with automated 7-day refresh cycles, paired with TreeSHAP attributions and a Shannon entropy uncertainty guardrail.",
      "Generated plain-English executive briefs via Gemini and delivered interactive waterfall visualizations in Gradio.",
    ],
    tech: ["Python", "CatBoost", "TreeSHAP", "FinBERT", "Gradio", "Gemini API"],
    githubUrl: "https://github.com/layasp",
  },
  {
    id: "tether",
    title: "Tether — Agentic Screen-Time & Habit Control System",
    tagline: "Stateful LangGraph agent enforcing digital focus contracts with Human-in-the-Loop breach interrupts.",
    category: "Agentic AI & ML",
    period: "2026",
    featured: true,
    metrics: "SQLite Checkpointed State + HITL Interrupts",
    highlights: [
      "Architected a multi-node LangGraph workflow with persistent SQLite checkpoints to monitor focus contracts, evaluate excuse validity, and simulate post-session behavioral drift.",
      "Implemented Human-in-the-Loop (HITL) breach interrupts and structured excuse evaluation before granting screen-time extensions.",
    ],
    tech: ["LangGraph", "Python", "SQLite", "Streamlit", "Agentic AI"],
    githubUrl: "https://github.com/layasp",
  },
  {
    id: "layam-calendar",
    title: "Layam Tamil Calendar (2025 – 2027)",
    tagline: "Bilingual Sivakasi-inspired daily tear-off & monthly Panchangam web app with 2x PNG export.",
    category: "Full-Stack Web & Mobile",
    period: "2026",
    featured: true,
    metrics: "1,095 Pre-Computed Days • Instant EN/TA Toggle",
    highlights: [
      "Modeled 1,095 days (2025–2027) of Tamil solar dates, Thithi, Nakshatram, Yogam, Nalla Neram, Rahu Kalam, South Indian Rasi charts, and festivals in structured bilingual JSON.",
      "Crafted authentic Sivakasi tear-off sheet physics, keyboard arrow navigation, monthly observance filters, and high-DPI PNG export.",
    ],
    tech: ["React 19", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "html-to-image"],
    githubUrl: "https://github.com/layasp",
    liveUrl: "https://layam-tamil-calendar.vercel.app",
  },
  {
    id: "dyslexia-simplifier",
    title: "Dyslexia-Friendly Text Simplifier & AI Exam Prep Kit",
    tagline: "Fine-tuned Flan-T5 LoRA models and local ChromaDB RAG assistant for accessible learning.",
    category: "Agentic AI & ML",
    period: "2026",
    highlights: [
      "Fine-tuned and benchmarked seven LoRA adapter configurations on google/flan-t5-base using WikiLarge sentence pairs, evaluating readability via SARI and Flesch-Kincaid Grade Level.",
      "Built a companion local RAG Exam Prep Kit using ChromaDB and Gemini to query lecture transcripts with cited answers.",
    ],
    tech: ["PyTorch", "Hugging Face PEFT (LoRA)", "Flan-T5", "ChromaDB", "Streamlit"],
    githubUrl: "https://github.com/layasp",
  },
  {
    id: "eye-tracking-capstone",
    title: "Predicting Student Attention & Engagement via Eye-Tracking",
    tagline: "B.E. Capstone pairing gaze-tracking ML classifiers with DeepSeek 685B MoE classroom insights.",
    category: "Agentic AI & ML",
    period: "2025",
    metrics: "1.00 SVM • 0.98 Random Forest • 0.89 LSTM",
    highlights: [
      "Engineered time-metric and visual-attention features from student eye-tracking sessions, achieving high classification accuracy across SVM, Random Forest, and LSTM architectures.",
      "Integrated DeepSeek 685B MoE LLM to translate attention drops into real-time instructional prompts for educators.",
    ],
    tech: ["Python", "Scikit-learn", "LSTM", "DeepSeek 685B", "Eye-Tracking"],
    githubUrl: "https://github.com/layasp",
  },
  {
    id: "mooving-and-callculator",
    title: "Moo-ving & c-ALL-culator (Full-Stack Web & Flutter Mobile)",
    tagline: "Cloud-hosted milk delivery management platform and multi-utility Android geometry/finance toolkit.",
    category: "Full-Stack Web & Mobile",
    period: "2026",
    highlights: [
      "Built and deployed Moo-ving, a full-stack delivery and subscription tracker powered by React, Node.js/Express, and MongoDB Atlas.",
      "Developed c-ALL-culator in Flutter/Dart with interactive geometry visualizers, currency converters, and construction calculators packaged via Codemagic.",
    ],
    tech: ["React", "Node.js", "MongoDB", "Flutter", "Dart"],
    githubUrl: "https://github.com/layasp",
  },
  {
    id: "spotless-and-sentiment",
    title: "Spotless AI Navigation Chatbot & Economic Sentiment Pipeline",
    tagline: "TensorFlow NLP onboarding assistant and public commentary sentiment analytics.",
    category: "Data & NLP",
    period: "2023 – 2024",
    highlights: [
      "Built an NLP-assisted navigation chatbot in TensorFlow to guide first-time users through registration, complaint filing, and tracking workflows.",
      "Analyzed large-scale YouTube economic commentary using Python, Pandas, and TextBlob to surface public sentiment distributions for policy communication.",
    ],
    tech: ["TensorFlow", "NLTK", "Python", "Pandas", "Tableau", "KNIME"],
    githubUrl: "https://github.com/layasp",
  },
];

export const SKILL_GROUPS = [
  {
    title: "AI, Machine Learning & Agents",
    skills: ["PyTorch", "TensorFlow", "CatBoost", "TreeSHAP", "LangChain", "LangGraph", "Hugging Face PEFT (LoRA)", "ChromaDB", "Scikit-learn"],
  },
  {
    title: "Full-Stack Web & Mobile",
    skills: ["React 19", "TypeScript", "Tailwind CSS v4", "Node.js & Express", "Flutter / Dart", "MongoDB", "Gradio", "Streamlit"],
  },
  {
    title: "Data Analytics & DevOps",
    skills: ["Python", "Pandas", "NumPy", "SQL / SQLite", "Tableau", "KNIME", "Docker", "GitLab CI/CD", "n8n"],
  },
];

export const LEADERSHIP_ITEMS = [
  {
    role: "Co-Founder & Lead Organizer — Mental Health Forum (KCT)",
    detail: "Spearheaded a 21-day behavioral habit challenge, led recruitment and content strategy, and organized the campus-wide 'Weather the Storm' speaker session.",
  },
  {
    role: "Author — 'Silent Contributors' Social Documentation Series",
    detail: "Documented and amplified the stories of campus sanitation workers, nurses, and security personnel, fostering dignity and community recognition.",
  },
  {
    role: "Campus & Student Governance Leadership",
    detail: "Literature Vertical President (KCT, 2024–25), Life@KCT Social Media Manager (2023–25), Skill Development Lead at Qbate Club ('War of Wits'), ISE Department Event Coordinator, and School Pupil Leader at CS Academy (2020–21).",
  },
  {
    role: "Public Speaking & National Leadership Fellowships",
    detail: "1st Place Elocution (Coimbatore Book Festival), Runner-Up (Maria Philip Young Leaders Debate), Regional Qualifier (Speak for India), Multiple MUN Best Delegate awards, Ananta Aspen Emerging Leaders Bootcamp (Rajasthan), and Super60 Fellow.",
  },
];

export const CERTIFICATIONS: CertificationGroup[] = [
  {
    category: "AI & Deep Learning",
    items: [
      { title: "Neural Networks and Deep Learning", issuer: "DeepLearning.AI" },
      { title: "Improving Deep Neural Networks", issuer: "DeepLearning.AI" },
      { title: "Generative AI: Foundation Models & Platforms", issuer: "IBM" },
      { title: "Generative AI: Introduction & Applications", issuer: "IBM" },
      { title: "Generative AI: Prompt Engineering Basics", issuer: "IBM" },
      { title: "Developing AI Applications with Python & Flask", issuer: "IBM" },
    ],
  },
  {
    category: "Data Science & Visualization",
    items: [
      { title: "Python for Data Science, AI & Development", issuer: "IBM" },
      { title: "Data Visualization with Tableau", issuer: "UC Davis" },
      { title: "Visual Analytics with Tableau", issuer: "UC Davis" },
      { title: "Fundamentals of Visualization with Tableau", issuer: "UC Davis" },
      { title: "Creating Dashboards & Storytelling with Tableau", issuer: "UC Davis" },
    ],
  },
  {
    category: "Full-Stack, Cloud & Specialised",
    items: [
      { title: "Front-End Apps with React & Back-End with Node.js/Express", issuer: "IBM" },
      { title: "Containers: Docker, Kubernetes & OpenShift", issuer: "IBM" },
      { title: "Microservices, Serverless & Cloud Computing", issuer: "IBM" },
      { title: "Text Retrieval & Search Engines", issuer: "Univ. of Illinois Urbana-Champaign" },
      { title: "Eyetracking Certification", issuer: "Kumaraguru College of Technology" },
    ],
  },
];