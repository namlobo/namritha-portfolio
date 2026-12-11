export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  commandAlias:
    | "attack-paths"
    | "streamlog"
    | "biasscope"
    | "unisync"
    | "poster-genre"
    | "habit-tracker";
  title: string;
  period: string;
  tags: string[];
  summary: string;
  bullets: string[];
  badge?: string;
  githubUrl?: string;
  links?: ProjectLink[];
  accentGradient: string;
  motif: string[];
  detectConfidence: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period?: string;
  bullets?: string[];
  kind: "experience" | "leadership";
}

export interface SkillGroup {
  id: string;
  folder: string;
  items: string[];
}

export const portfolioContent = {
  system: {
    host: "nam.sys",
    promptPrefix: "guest@nam.sys:~$",
    bootLines: [
      "[ OK ] mounting /home/nam",
      "[ OK ] loading projects: 6",
      "[ OK ] loading experience: 1",
    ],
    asciiBanner: [
      " _   _    _    __  __   ____ __   __ ____  ",
      "| \\ | |  / \\  |  \\/  | / ___|\\ \\ / // ___| ",
      "|  \\| | / _ \\ | |\\/| | \\___ \\ \\ V / \\___ \\ ",
      "| |\\  |/ ___ \\| |  | |  ___) | | |   ___) |",
      "|_| \\_/_/   \\_\\_|  |_|.|____/  |_|  |____/ ",
    ],
    playerLine: "Currently 1 player on.",
  },
  profile: {
    name: "Namritha Diya Lobo",
    shortHandle: "namritha",
    tagline:
      "Computer Science undergraduate building distributed systems, cloud security and AI",
    location: "Bengaluru, India",
    roleTarget: "Software Engineering · Product Roles",
    bio: "Final-year Computer Science undergraduate at PES University with a 9.01 CGPA and hands-on experience building backend, full-stack, distributed systems, cloud security and AI-enabled applications. Proficient in Python and Java, with experience in REST APIs, SQL, React, Kafka and cloud technologies. Interested in developing secure, scalable and maintainable enterprise software through collaborative engineering and continuous learning.",
  },
  education: {
    institution: "PES University",
    degree: "B.Tech in Computer Science",
    period: "2023 to 2027",
    cgpa: "9.01",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Analysis & Design",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Distributed Systems",
      "Machine Learning",
    ],
    achievement: {
      title: "CNR Scholarship",
      detail:
        "Awarded for academic excellence among the top 20% of achievers from 1st to 6th semester.",
    },
  },
  projects: [
    {
      id: "attack-paths",
      commandAlias: "attack-paths",
      title: "Cloud Attack Scenario Generation",
      period: "2025 to present",
      tags: ["Python", "AWS IaC", "Graph Modeling", "LLMs"],
      summary:
        "Cloud security analysis framework modeling IaC security state graphs, ranking multi-stage attack paths, and synthesizing cyberattack scenarios via LLMs.",
      bullets: [
        "Cloud security analysis framework that parses Infrastructure-as-Code templates and security configurations into security state graphs modeling cloud resources, permissions and connectivity.",
        "Extracts and ranks feasible multi-stage attack paths by exploit severity and privilege-escalation potential, then generates synthetic cyberattack scenarios through an LLM pipeline with iterative quality evaluation.",
      ],
      accentGradient: "from-[#0B1F3A] via-[#0F2F4A] to-[#0A1117]",
      motif: [
        "  [IAM]──>[EC2]",
        "    │      │",
        "    ▼      ▼",
        "  [S3]───>[KMS]",
      ],
      detectConfidence: "0.97",
    },
    {
      id: "streamlog",
      commandAlias: "streamlog",
      title: "StreamLog",
      period: "2026",
      tags: ["Python", "Apache Kafka", "Apache Flink", "Distributed Systems"],
      summary:
        "Distributed Kafka-to-Flink event-time processing pipeline detecting and reconstructing anomaly propagation across 600 simulated events.",
      bullets: [
        "Distributed Kafka-to-Flink event-time processing pipeline that detects and reconstructs anomaly propagation across 600 simulated events spanning four network topologies.",
        "Achieved 0.9624 F1 for node-level risk classification; evaluated scalability using precision, recall and latency across Kafka partitions and Flink parallelism.",
      ],
      badge: "Accepted to IEEE CONECCT 2026",
      // TODO: replace with specific StreamLog repository URL
      githubUrl: "https://github.com/namlobo",
      accentGradient: "from-[#0A2538] via-[#0B353B] to-[#0A1117]",
      motif: [
        "  kafka ──▶ flink",
        "   │win:t0   │f1:0.96",
        "   ▼         ▼",
        "  [node_04]─▶[alert]",
      ],
      detectConfidence: "0.96",
    },
    {
      id: "biasscope",
      commandAlias: "biasscope",
      title: "BiasScope – RAG-Based Social Bias Detection",
      period: "2026",
      tags: ["Python", "Flask", "NLP", "RAG", "Gemini API"],
      summary:
        "Inference-time framework identifying gender and occupational biases in LLM outputs using rule-based NLP, interpretable scoring, and RAG fairness mitigation.",
      bullets: [
        "Developed an inference-time framework to identify gender and occupational biases in LLM-generated responses using rule-based NLP analysis and interpretable bias scoring.",
        "Integrated RAG-based fairness guidelines and prompt engineering to generate and compare mitigated responses against baseline outputs.",
      ],
      githubUrl: "https://github.com/namlobo/rag-bias-detection-llm",
      accentGradient: "from-[#092036] via-[#0E313D] to-[#0A1117]",
      motif: [
        "  [LLM] ─▶ [NLP Rules]",
        "    │         │",
        "    ▼         ▼",
        "  [RAG] ─▶ [Mitigated]",
      ],
      detectConfidence: "0.96",
    },
    {
      id: "unisync",
      commandAlias: "unisync",
      title: "UniSync",
      period: "2026",
      tags: ["Java", "Spring Boot", "MySQL", "OOP", "REST APIs"],
      summary:
        "Java Spring Boot MVC student resource marketplace supporting buying, selling, lending and bartering with relational MySQL schemas.",
      bullets: [
        "Java Spring Boot MVC application with Controller, Service, DAO and API layers for a student resource marketplace supporting buying, selling, lending and bartering.",
        "Relational database schemas and a modular architecture using object-oriented principles and design patterns for maintainability and extensibility.",
      ],
      // TODO: replace with specific UniSync repository URL
      githubUrl: "https://github.com/namlobo",
      accentGradient: "from-[#0B1F3A] via-[#0D2E36] to-[#0A1117]",
      motif: [
        "  Controller ─▶ Service",
        "      │            │",
        "      ▼            ▼",
        "    [API] ◀── [MySQL DAO]",
      ],
      detectConfidence: "0.94",
    },
    {
      id: "poster-genre",
      commandAlias: "poster-genre",
      title: "Movie Genre Prediction from Posters",
      period: "2025",
      tags: ["Python", "PyTorch", "CNN", "ResNet34", "Computer Vision"],
      summary:
        "Deep learning pipeline predicting multi-label movie genres from poster imagery using CNNs and fine-tuned ResNet34 transfer learning.",
      bullets: [
        "Deep learning pipeline that predicts movie genres from poster images using convolutional neural networks and transfer learning.",
        "Fine-tuned ResNet34 and evaluated performance across multiple genre labels, using image preprocessing and feature extraction for multi-label classification.",
      ],
      // TODO: replace with specific Movie Genre Prediction repository URL
      githubUrl: "https://github.com/namlobo",
      accentGradient: "from-[#082233] via-[#0F3338] to-[#0A1117]",
      motif: [
        "  [IMG 224x224]",
        "      │ conv3x3",
        "      ▼",
        "  ResNet34 ─▶ [y_hat]",
      ],
      detectConfidence: "0.93",
    },
    {
      id: "habit-tracker",
      commandAlias: "habit-tracker",
      title: "Gamified Habit Tracker",
      period: "2024",
      tags: [
        "React",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
      ],
      summary:
        "Full-stack habit tracking platform with React modular navigation, Express REST APIs, and MongoDB storage for habits, journals, accounts, and items.",
      bullets: [
        "Developed a full-stack habit tracking application with React-based navigation and modular components, integrating frontend API clients with a Node.js and Express backend.",
        "Implemented backend routes and data models for habit tracking, journals, user accounts, and item purchases, using MongoDB for persistent storage.",
      ],
      links: [
        {
          label: "Frontend",
          url: "https://github.com/namlobo/Gamified_tracker-frontend",
        },
        {
          label: "Backend",
          // TODO: replace with specific Gamified Habit Tracker backend repository URL
          url: "https://github.com/namlobo",
        },
      ],
      accentGradient: "from-[#0A1E33] via-[#0C2D36] to-[#0A1117]",
      motif: [
        "  [React UI] ─▶ [REST]",
        "      │           │",
        "      ▼           ▼",
        "  [Express] ─▶ [MongoDB]",
      ],
      detectConfidence: "0.95",
    },
  ] satisfies ProjectItem[],
  experience: [
    {
      id: "ta-ml",
      role: "Teaching Assistant, Machine Learning",
      organization: "PES University",
      period: "2026 to present",
      kind: "experience",
      bullets: [
        "Guides students through ML laboratory assignments, model implementation, debugging and experimentation.",
        "Evaluates mini-projects and conducts viva examinations with technical feedback on implementation correctness, problem-solving approaches and results.",
      ],
    },
    {
      id: "maaya-25",
      role: "Operations Head",
      organization: "Maaya '25, PESU Annual Techno Cultural Fest",
      kind: "leadership",
    },
    {
      id: "equinox",
      role: "Vice Head",
      organization: "Equinox, The Space Club",
      kind: "leadership",
    },
    {
      id: "acmw",
      role: "Technical Team Member",
      organization: "ACM-W, PES University",
      kind: "leadership",
    },
  ] satisfies ExperienceItem[],
  skills: [
    {
      id: "languages",
      folder: "languages/",
      items: ["Python", "Java", "C", "C++", "SQL"],
    },
    {
      id: "software",
      folder: "software/",
      items: ["Spring Boot", "React", "REST APIs", "MVC", "OOP", "Git"],
    },
    {
      id: "distributed",
      folder: "distributed/",
      items: ["Apache Kafka", "Apache Flink"],
    },
    {
      id: "cloud-security",
      folder: "cloud-security/",
      items: [
        "AWS",
        "Infrastructure-as-Code",
        "Cloud Security",
        "Attack Graph Modeling",
      ],
    },
    {
      id: "ai-ml",
      folder: "ai-ml/",
      items: [
        "LLMs",
        "Prompt Engineering",
        "PyTorch",
        "CNNs",
        "ResNet34",
        "Computer Vision",
        "Scikit-learn",
      ],
    },
    {
      id: "data-tools",
      folder: "data-tools/",
      items: ["MySQL", "Query Optimization", "Docker", "NumPy", "Pandas"],
    },
  ] satisfies SkillGroup[],
  contact: {
    github: "https://github.com/namlobo",
    githubHandle: "namlobo",
    linkedin: "https://www.linkedin.com/in/namritha-lobo-976bb2232/",
    email: "namrithalobo05@gmail.com",
  },
};
