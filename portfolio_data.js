// ==========================================
// PORTFOLIO DATA CONFIGURATION
// ==========================================
// Edit any text, values, or links below. The website will automatically update.

window.PORTFOLIO_DATA = {
  profile: {
    name: "Kishore Manju Gunasekaran",
    avatarText: "KMG", // Text shown in the central avatar circle
    title: "AI Engineer",
    subtitle: "Generative AI · Agentic AI · Full-Stack",
    summary: "Production AI engineer who ships. Architected 3 enterprise-grade AI agents using Qwen, Ollama, and OpenAI APIs — cutting 40+ hours/week of manual work. Specialized in RAG pipelines, multi-agent orchestration, and LLM-powered automation at scale.",
    
    // Stats shown in the Hero section
    stats: [
      { value: "3+", label: "AI Agents Shipped" },
      { value: "40h", label: "Weekly Automation" },
      { value: "92%", label: "Extraction Accuracy" }
    ],
    
    // Floating chips around the central avatar circle
    floatingChips: [
      { text: "RAG Pipeline", dotColor: "#3b82f6" },
      { text: "Qwen LLM", dotColor: "#06b6d4" },
      { text: "Agentic AI", dotColor: "#10b981" },
      { text: "Automation Anywhere", dotColor: "#8b5cf6" }
    ],
    
    // Contact information
    contact: {
      email: "mgkishoremanju@gmail.com",
      phone: "+91-9042-3040-59",
      location: "Kanchipuram, Tamil Nadu",
      linkedinUrl: "https://www.linkedin.com/in/kishore-manju-gunasekaran-b7b625312/"
    }
  },

  // 6 Technical Skill Categories
  skills: [
    {
      category: "LLMs & Generative AI",
      icon: "🤖",
      iconBg: "rgba(59,130,246,0.1)",
      tags: [
        "OpenAI API", "Qwen", "Ollama", "HuggingFace", "RAG", 
        "LangChain", "LlamaIndex", "Prompt Engineering", 
        "Embedding Models", "Function Calling", "Multi-Agent Systems"
      ]
    },
    {
      category: "Languages & Frameworks",
      icon: "⚡",
      iconBg: "rgba(6,182,212,0.1)",
      tags: [
        "Python", "SQL", "JavaScript", "HTML/CSS", "Ruby on Rails", 
        "FastAPI", "REST APIs", "React.js", "MCP"
      ]
    },
    {
      category: "Automation & RPA",
      icon: "🔄",
      iconBg: "rgba(139,92,246,0.1)",
      tags: [
        "Automation Anywhere", "Task Bots", "Unattended Automation", 
        "GitHub Actions", "CI/CD", "Process Automation"
      ]
    },
    {
      category: "Data & Analytics",
      icon: "📊",
      iconBg: "rgba(16,185,129,0.1)",
      tags: [
        "Power BI", "Tableau", "PostgreSQL", "Data Visualization", 
        "KPI Dashboards", "ETL Pipelines"
      ]
    },
    {
      category: "Cloud & DevOps",
      icon: "☁️",
      iconBg: "rgba(245,158,11,0.1)",
      tags: [
        "Google Cloud (GCP)", "Cloudinary", "Git", "Docker", "Serverless"
      ]
    },
    {
      category: "ML & Computer Vision",
      icon: "🧠",
      iconBg: "rgba(239,68,68,0.1)",
      tags: [
        "OCR", "PCA", "LDA", "MLP Neural Networks", "Facial Recognition", "GPT-4 Vision"
      ]
    }
  ],

  // Career Experience
  experience: [
    {
      company: "Intellius Recode Solutions",
      role: "Software Engineer — AI & Automation",
      location: "Kanchipuram, India",
      period: "Aug 2025 – Present",
      projects: [
        {
          title: "AI PDF Intelligence Agent",
          badge: "Production",
          bullets: [
            "Architected a production-grade PDF Intelligence Agent using Qwen LLM and RAG pipeline design, enabling natural language querying across 1,000+ document repositories with sub-3-second response latency and 92%+ extraction accuracy.",
            "Engineered advanced prompt optimization and retrieval-augmented generation (RAG) strategies, reducing hallucination error rates by ~40% and improving document comprehension precision across complex multi-page PDFs.",
            "Designed conversational document analysis workflows that cut manual document search time by 70%, delivering real-time precision retrieval at scale for business users."
          ],
          metrics: [
            "↓ 70% search time",
            "↓ 40% hallucination",
            "92%+ accuracy",
            " <3s latency"
          ]
        },
        {
          title: "Campaign Performance Optimization Agent",
          badge: "Agentic AI",
          bullets: [
            "Engineered an Agentic AI campaign system that autonomously publishes LinkedIn content, monitors 5+ KPIs (CTR, impressions, engagement, conversion), and triggers AI-powered recommendations — reducing campaign review cycles by 60%.",
            "Deployed an AI recommendation engine that identifies performance bottlenecks and surfaces actionable optimizations, improving average campaign engagement rates by ~35%.",
            "Built full-stack automation (Ollama · SQL · React.js · REST APIs) eliminating 15+ hours/week of manual campaign reporting."
          ],
          metrics: [
            "↓ 60% review cycles",
            "↑ 35% engagement",
            "15h/week saved"
          ]
        },
        {
          title: "Analytics Monitoring Dashboard & Enterprise Automation",
          badge: "RPA + BI",
          bullets: [
            "Developed real-time BI dashboards connecting live PostgreSQL pipelines to surface KPIs and operational metrics for 20+ stakeholders across 5 business units, cutting data-to-insight turnaround from 2 days to under 1 hour.",
            "Automated reporting pipelines, reducing manual report generation effort by 80% through real-time database integration and scheduled data workflows.",
            "Architected Automation Anywhere RPA bots for enterprise process automation, deploying 3+ unattended bots that saved ~25 hours/week of manual operational effort."
          ],
          metrics: [
            "↓ 80% report effort",
            "2 days → <1 hour",
            "25h/week automated"
          ]
        }
      ]
    }
  ],

  // Key Projects (for Cards and detail Modals)
  projects: [
    {
      id: "geneval",
      number: "01 / Generative AI",
      title: "GEN EVAL — AI Homework Evaluator",
      desc: "Full-stack AI grading platform using GPT-4 Vision + OCR. 88% accuracy, 75% time reduction.",
      stack: ["OpenAI GPT-4V", "OCR", "Ruby on Rails", "PostgreSQL"],
      metric: "↑ 88% grading accuracy · ↓ 75% manual effort",
      
      // Visual Mockup specific data
      visualType: "bars",
      visualData: {
        accuracy: "88%",
        graded: "50+",
        saved: "75%",
        label: "OCR + GPT-4V Analysis",
        bars: [85, 70, 92, 78, 88]
      },

      // Modal detailed values
      modal: {
        subtitle: "Generative AI · Computer Vision · Full-Stack",
        metrics: [
          "88% grading accuracy",
          "↓75% manual effort",
          "50+ concurrent submissions"
        ],
        desc: "Engineered a full-stack AI grading platform that uses OpenAI GPT-4 Vision + OCR to evaluate handwritten math homework. Optimized prompt chains to minimize hallucination errors. Deployed with Cloudinary CDN for real-time image delivery, supporting concurrent evaluation of 50+ submissions at sub-5-second latency. Achieves ~88% grading accuracy vs manual benchmarks.",
        tech: "Stack: OpenAI GPT-4 Vision · OCR · Ruby on Rails · PostgreSQL · Active Storage · Cloudinary CDN · GitHub Actions"
      }
    },
    {
      id: "stock",
      number: "02 / Data Engineering",
      title: "Stock Performance Analysis Platform",
      desc: "Real-time analytics platform tracking 100+ equities. Automated daily CI/CD data refresh.",
      stack: ["Yahoo Finance API", "GCP", "React.js", "Power BI"],
      metric: "100+ equities · 8h/week automated · 99.9% data freshness",

      // Visual Mockup specific data
      visualType: "chart",
      visualData: {
        equities: "100+",
        chartPoints: "0,20 10,16 20,18 30,10 40,12 50,6 60,8 70,2 80,4",
        gains: [
          { name: "AAPL", value: "↑ 2.4%", isPositive: true },
          { name: "MSFT", value: "↓ 0.8%", isPositive: false },
          { name: "NVDA", value: "↑ 1.2%", isPositive: true }
        ]
      },

      // Modal detailed values
      modal: {
        subtitle: "Data Engineering · Analytics · Cloud",
        metrics: [
          "100+ equities tracked",
          "99.9% data freshness",
          "8h/week automated"
        ],
        desc: "Architected a real-time stock analytics platform leveraging Yahoo Finance API for live market data ingestion, Google Cloud Platform for scalable storage, and Power BI for actionable investment dashboards. Automated daily data refresh pipelines via GitHub Actions CI/CD, ensuring 99.9% data freshness and eliminating 8+ hours/week of manual data processing.",
        tech: "Stack: Yahoo Finance API · Google Cloud Platform · React.js · Power BI · GitHub Actions · CI/CD"
      }
    },
    {
      id: "facial",
      number: "03 / Machine Learning",
      title: "Facial Recognition System",
      desc: "Multi-algorithm recognition pipeline using PCA + LDA + MLP ensemble. 94%+ accuracy.",
      stack: ["PCA", "LDA", "MLP Neural Net", "Python"],
      metric: "94%+ identification accuracy · Real-time inference",

      // Visual Mockup specific data
      visualType: "ml",
      visualData: {
        avatar: "👤",
        accuracy: "94%",
        algorithms: ["PCA", "LDA", "MLP"]
      },

      // Modal detailed values
      modal: {
        subtitle: "Machine Learning · Computer Vision",
        metrics: [
          "94%+ identification accuracy",
          "Real-time inference",
          "Ensemble model"
        ],
        desc: "Engineered a multi-algorithm facial recognition and imposter detection system using a PCA + LDA + MLP neural network ensemble approach. Demonstrates applied expertise in dimensionality reduction, linear discriminant analysis, and neural network classification. Achieved 94%+ identification accuracy on held-out test datasets with real-time inference capability.",
        tech: "Stack: Python · PCA · LDA · MLP Neural Network · OpenCV · NumPy · Scikit-learn"
      }
    }
  ],

  // Career/Education Journey
  timeline: [
    {
      period: "2020 – 2023",
      title: "B.S. Mathematics",
      sub: "SRM Arts and Science College · University of Madras · CGPA 8.10/10 — Built the analytical foundation for AI/ML work.",
      tags: ["Statistics", "Linear Algebra", "Probability"]
    },
    {
      period: "2023 – 2025",
      title: "M.S. Applied Data Science",
      sub: "SRM University · CGPA 8.82/10 — Specialized in machine learning, NLP, and AI systems engineering.",
      tags: ["Deep Learning", "NLP", "Data Engineering", "ML Systems"]
    },
    {
      period: "Aug 2025 – Present",
      title: "Software Engineer — AI & Automation",
      sub: "Intellius Recode Solutions · Shipping 3 production AI agents. Specializing in Generative AI, Agentic AI, and enterprise RPA automation.",
      tags: ["GenAI", "RAG", "Agentic AI", "RPA", "Full-Stack"]
    }
  ],

  // High-Impact Highlights
  achievements: [
    {
      icon: "🚀",
      iconBg: "rgba(59,130,246,0.08)",
      value: "3",
      label: "Production AI agents deployed in 10 months with zero critical post-deployment incidents"
    },
    {
      icon: "⚡",
      iconBg: "rgba(16,185,129,0.08)",
      value: "40h",
      label: "Manual work automated per week via Agentic AI pipelines and Automation Anywhere RPA bots"
    },
    {
      icon: "🎯",
      iconBg: "rgba(6,182,212,0.08)",
      value: "70%",
      label: "Reduction in document retrieval time via RAG + prompt optimization on Qwen LLM"
    },
    {
      icon: "📈",
      iconBg: "rgba(139,92,246,0.08)",
      value: "60%",
      label: "Reduction in campaign review cycles through end-to-end Agentic AI campaign management"
    }
  ]
};
