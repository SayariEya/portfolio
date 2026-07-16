import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SkillsSection } from "@/components/SkillsSection";
import { Mail, Phone, Linkedin, Download, ExternalLink, ChevronDown, Star, Award, GraduationCap, Globe } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Eya Sayari Portfolio - AI & Data Science Consultant
 * Design: Premium Professional with custom color scheme
 * Color Palette: Paper (#FFFFFF), Accent Blue (#2563EB), Text (#0F172A), Soft Slate (#475569)
 * Typography: Space Grotesk (display) + IBM Plex Sans (body)
 * Images: Store in /public/images/ folder
 */

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".reveal-on-scroll")) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      id: 1,
      title: "01 · ASK & GET — Generative AI Document Intelligence Platform",
      role: "AI Engineer | PwC France & Maghreb",
      image: "/images/projects/ask-and-get.jpg",
      description:
        "Designed and built an end-to-end Generative AI platform combining LLMs, RAG, NLP, and multi-agent architectures to automate regulatory research, document intelligence, client due diligence, and financial analysis for financial-services clients — cutting manual document analysis time by an estimated 30–40%.",
      bullets: [
        "Built a RAG-based assistant answering regulatory and compliance questions over a knowledge base of 100+ regulatory PDFs, with real-time web search fallback.",
        "Implemented semantic search and vector embeddings (FAISS) with LLM-based reasoning for accurate, context-aware responses — reducing research turnaround from days to hours.",
        "Built a document-intelligence module for PDF, DOCX, and PPTX uploads, auto-generating executive summaries, extracting key insights, and answering natural-language questions.",
        "Applied NLP pipelines and LLM reasoning to improve knowledge extraction and document understanding.",
        "Developed an AI-powered client intelligence engine that runs automated web research to surface reputational, financial, and legal risk, perform competitive analysis, and generate full client assessment reports with strategic recommendations.",
        "Built a financial analysis engine that extracts data from uploaded statements (or manual entry), computes key financial ratios, assesses financial health, and generates risk-scored analytical reports with recommendations."
      ],
      techStack: ["Python", "Flask", "Gemini", "Azure OpenAI", "FAISS", "RAG", "NLP", "REST APIs", "Vector Embeddings", "Semantic Search"]
    },
    {
      id: 2,
      title: "02 · DocsAlignAI — Multi-Agent Financial Validation Platform",
      role: "AI Engineer | PwC France & Maghreb",
      image: "/images/projects/docsalignai.jpg",
      description:
        "Designed a multi-agent Generative AI system automating financial KPI extraction, reconciliation, and validation across heterogeneous corporate documents, processing dozens of reports per cycle.",
      bullets: [
        "Built an LLM-based reasoning pipeline to detect KPI inconsistencies and harmonize financial metrics across entities and time periods.",
        "Implemented automated validation mechanisms that cut manual reconciliation effort by an estimated 25–30% while improving reporting accuracy.",
        "Delivered a structured interface surfacing detected inconsistencies, validated metrics, and analytical insights for consulting teams."
      ],
      techStack: ["Python", "Gemini", "Azure OpenAI", "Multi-Agent Systems", "NLP", "Document Processing"]
    },
    {
      id: 3,
      title: "03 · Public Development Bank — Regulatory Transformation (Tunisia)",
      role: "AI & Data Consultant | PwC France & Maghreb",
      image: "/images/projects/public-development-bank.jpg",
      description:
        "Supported a national development bank's compliance program against Central Bank of Tunisia Circular No. 2025-08.",
      bullets: [
        "Ran regulatory gap assessments across multiple governance and compliance domains.",
        "Benchmarked existing banking processes against regulatory requirements.",
        "Designed a phased compliance roadmap supporting institutional readiness ahead of audit deadlines.",
        "Supported regulatory documentation and risk-mitigation strategy."
      ],
      techStack: ["Regulatory Compliance", "Risk Assessment", "Banking", "Roadmap Design"]
    },
    {
      id: 4,
      title: "04 · Carrefour Banque — Continuous Control Monitoring (Level 2)",
      role: "AI & Data Consultant | PwC France & Maghreb",
      image: "/images/projects/carrefour-banque.jpg",
      description:
        "Contributed to a Level 2 Continuous Control Monitoring framework for a French banking institution, covering multiple operational risk indicators.",
      bullets: [
        "Supported automated operational risk detection, reducing manual review workload for the compliance team.",
        "Strengthened internal control processes through standardized monitoring and structured risk-indicator tracking, improving audit traceability."
      ],
      techStack: ["Control Monitoring", "Operational Risk", "Banking", "Audit Traceability"]
    },
    {
      id: 5,
      title: "05 · SmartScope AI — Multi-Agent Project Planning System",
      role: "PwC Internal Hackathon — 2nd Place",
      image: "/images/projects/smartscope-ai.jpg",
      description:
        "Co-developed a multi-agent Generative AI system simulating a full consulting delivery team, transforming RFPs into structured project plans — automating Work Breakdown Structure generation, effort estimation, risk analysis, and delivery planning through coordinated AI agents.",
      bullets: [
        "Built a multi-agent Generative AI system that simulates consulting delivery team workflows.",
        "Automated Work Breakdown Structure generation, effort estimation, risk analysis, and delivery planning.",
        "Delivered a coordinated AI system for fast project definition and planning."
      ],
      techStack: ["Generative AI", "Multi-Agent Systems", "Project Planning", "RFP Automation"]
    },
    {
      id: 6,
      title: "06 · Detection of Electrical Appliance Defects — Energy Disaggregation",
      role: "AI Engineer",
      image: "/images/projects/electrical-defects.jpg",
      description:
        "Developed an AI pipeline to detect anomalies and faults in electrical appliances using energy disaggregation on time-series power data.",
      bullets: [
        "Built an LSTM autoencoder (encoder–decoder architecture) to learn normal consumption patterns and flag deviations as anomalies.",
        "Engineered preprocessing and thresholding logic to isolate anomalous power spikes from total active power signals.",
        "Delivered visual analytics (anomaly-over-time plots) for early fault detection with high accuracy, improving the fault-detection rate through model optimization."
      ],
      techStack: ["Python", "LSTM", "Pandas", "NumPy", "Matplotlib"]
    },
    {
      id: 7,
      title: "07 · Banking Risk Management — Classifier Benchmarking",
      role: "AI Engineer",
      image: "/images/projects/banking-risk-management.jpg",
      description:
        "Assessed multiple ML classifiers for credit/banking risk prediction to support risk-based decision-making.",
      bullets: [
        "Applied SMOTE for class balancing, feature scaling, and Recursive Feature Elimination (RFE) for feature selection.",
        "Trained and compared five classifiers: Logistic Regression, Random Forest, Decision Tree, Gradient Boosting, and XGBoost.",
        "Evaluated models with F1 Score, Confusion Matrix, and ROC AUC (best model reached ~0.90+ ROC AUC), identifying the most effective classifier for deployment.",
        "Visualized model performance through confusion matrices and ROC curves for stakeholder interpretation."
      ],
      techStack: ["Python", "Scikit-learn", "XGBoost", "SMOTE", "RFE", "Model Evaluation"]
    },
    {
      id: 8,
      title: "08 · Diabetes Prediction Analysis",
      role: "AI Engineer",
      image: "/images/projects/diabetes-prediction.jpg",
      description:
        "Built and evaluated classification models to predict diabetes risk from patient health indicators.",
      bullets: [
        "Performed data cleaning, feature selection, and exploratory analysis on health-factor data.",
        "Trained and compared Logistic Regression, Decision Tree, and Random Forest classifiers.",
        "Achieved a ROC AUC of 0.97, evaluated with Accuracy, F1 Score, and ROC AUC metrics."
      ],
      techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn"]
    },
    {
      id: 9,
      title: "09 · Diamond Price Prediction — Gradient Descent from Scratch",
      role: "Machine Learning Project",
      image: "/images/projects/diamond-price-prediction.jpg",
      description:
        "Implemented linear regression with gradient descent to predict diamond prices and study optimization behavior.",
      bullets: [
        "Built gradient descent from first principles and evaluated multiple learning rates (0.00001, 0.1, 0.5) to compare convergence and prediction accuracy.",
        "Performed data preprocessing, transformation, and model validation.",
        "Visualized actual vs. predicted price in 3D across carat and depth features to derive pricing insights."
      ],
      techStack: ["Python", "NumPy", "Pandas", "Scikit-learn", "Matplotlib"]
    },
    {
      id: 10,
      title: "10 · Optimal Design of Multi-Energy Networks",
      role: "Energy Systems Optimization",
      image: "/images/projects/multi-energy-networks.jpg",
      description:
        "Optimized a multi-energy network — solar panels, fuel cells, electrolyzers, hydrogen storage, and heat converters — for cost-efficient, reliable operation.",
      bullets: [
        "Formulated and solved the sizing/dispatch problem using Mixed-Integer Linear Programming (MILP) and Genetic Algorithms (GA).",
        "Identified optimal component sizing that reduced investment and operational costs.",
        "Visualized optimal decisions per network component with comparative bar charts."
      ],
      techStack: ["Python", "NumPy", "SciPy", "Matplotlib", "MILP", "Genetic Algorithms", "Optimization"]
    },
    {
      id: 11,
      title: "11 · Online Shopping Habits Analysis",
      role: "Data Analyst",
      image: "/images/projects/online-shopping-habits.jpg",
      description:
        "Studied online shopping behavior across socio-professional categories and age groups through primary survey data.",
      bullets: [
        "Designed and ran a questionnaire targeting varied demographic and professional profiles.",
        "Applied Multiple Correspondence Analysis (MCA) and hierarchical clustering to segment shoppers by behavior.",
        "Identified key demographics, shopping frequency, popular product categories, average spend by group, and commonly used platforms.",
        "Assessed how shopper experience level influences purchasing behavior."
      ],
      techStack: ["R", "FactoMineR", "ggplot2", "factoextra", "dplyr", "corrplot", "questionr"]
    },
    {
      id: 12,
      title: "12 · Data Professional Survey Breakdown",
      role: "Data Analyst",
      image: "/images/projects/data-professional-survey.jpg",
      description:
        "Analyzed survey data from 40 data professionals to surface demographic, salary, and work-satisfaction trends.",
      bullets: [
        "Built an interactive Power BI dashboard covering country distribution, salary by job title, favorite programming languages, and satisfaction scores.",
        "Surfaced key metrics: average age (32.2), work/life balance satisfaction (5.84/10), salary satisfaction (4.05/10), and self-reported difficulty breaking into data roles."
      ],
      techStack: ["Power BI"]
    },
    {
      id: 13,
      title: "13 · Dynamic Project Management Web Platform",
      role: "Full-Stack Developer",
      image: "/images/projects/project-management-platform.jpg",
      description:
        "Built a full-stack web application for company project department management — task tracking, team collaboration, and reporting.",
      bullets: [
        "Developed the frontend (HTML, CSS, JavaScript) and backend (Java) with a SQL/Oracle database layer.",
        "Modeled the system architecture in StarUML before implementation.",
        "Delivered centralized project tracking with clear visibility into task assignments, deadlines, and progress, plus reporting on resource usage and team performance."
      ],
      techStack: ["HTML", "CSS", "JavaScript", "Java", "SQL", "Oracle", "StarUML"]
    }
  ];

  const testimonials = [
    {
      id: 1,
      text: "Eya delivered a proactive, business-driven technical solution that consistently translated PwC France requirements into high-quality AI outcomes. She stayed close to our business needs and demonstrated excellent judgment on complex regulatory use cases.",
      author: "Director, PwC France",
      company: "PwC France",
      rating: 5
    },
    {
      id: 2,
      text: "Eya delivered excellent performance on Generative AI work and maintained clear, structured communication with stakeholders. She was always available, respected deadlines, and adapted quickly to evolving requirements.",
      author: "Senior Manager, PwC France",
      company: "PwC France",
      rating: 5
    },
    {
      id: 3,
      text: "Throughout our collaboration, Eya consistently demonstrated strong analytical capabilities, professionalism and a proactive approach to her work. She quickly adapted to new challenges, took ownership of her responsibilities, and consistently delivered high-quality results in both internal innovation initiatives and client engagements. Across all these assignments, Eya consistently impressed me with her commitment, adaptability and collaborative mindset. She established strong working relationships with colleagues and business teams and approached every challenge with professionalism and willingness to learn more. I have no hesitation in recommending Eya Sayari for any opportunity she chooses to pursue. She is a dedicated professional with strong technical skills.",
      author: "Manager",
      company: "PwC France",
      rating: 5
    }
  ];

  const certificates = [
    {
      id: 1,
      title: "PwC AI Hackathon",
      achievement: "2nd Place",
      description: "Delivered an award-winning AI prototype under competitive deadline pressure.",
      year: "2024"
    },
    {
      id: 2,
      title: "Engineering Degree",
      achievement: "Statistics & Data Science",
      description: "Completed an engineering degree with a strong focus on AI, analytics, and financial modeling.",
      year: "2025"
    },
    {
      id: 3,
      title: "Language Certifications",
      achievement: "DELF B2, TOEIC B2, German B1",
      description: "Validated French, English, and German proficiency for international collaboration.",
      year: "2024"
    }
  ];

  const certificateFiles = [
    { id: 1, label: "Supervised Machine Learning", file: "/certif/supervised-machine-learning.pdf" },
    { id: 2, label: "Linear Regression with NumPy and Python", file: "/certif/Coursera.pdf" },
    { id: 3, label: "Operations Research (1): Models and Applications 5th", file: "/certif/coursera-verified.pdf" },
    { id: 4, label: "Collaborate Effectively for Professional Success (IBM)", file: "/certif/course1-google.pdf" },
    { id: 5, label: "R from DataCamp", file: "/certif/collaborate-effectively-for-pro.pdf" },
    { id: 6, label: "Building Recommendation Engines in Python", file: "/certif/certificate.pdf" },
    { id: 7, label: "Certificate", file: "/certif/certificate-2.pdf" }
  ];

  const skills = {
    "Programming Languages": ["Python", "SQL", "R", "Java", "C"],
    "Machine Learning & Deep Learning": [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Supervised & Unsupervised Learning",
      "Time Series Analysis",
      "Feature Engineering",
      "Model Evaluation",
      "XGBoost",
      "LightGBM"
    ],
    "Generative AI & LLM Engineering": [
      "GPT",
      "Gemini",
      "Azure OpenAI",
      "Retrieval-Augmented Generation (RAG)",
      "Multi-Agent Systems",
      "Prompt Engineering",
      "NLP Pipelines"
    ],
    "Vector Search & Embeddings": [
      "FAISS",
      "ChromaDB",
      "Pinecone",
      "Semantic Search",
      "Embedding-based Retrieval"
    ],
    "MLOps & Cloud (in progress)": ["Azure AI Services", "Databricks"],
    "Backend & APIs": ["Flask", "REST APIs", "API Integration"],
    "Data Engineering": ["ETL Pipelines", "Data Cleaning", "Data Processing", "Pandas", "NumPy"],
    "Databases": ["SQL Server", "Oracle SQL", "MongoDB"],
    "Visualization & BI": ["Power BI", "Matplotlib", "Seaborn"],
    "Tools & Version Control": ["Git"],
    "Languages": ["German (B1)", "English (TOEIC – B2)", "French (DELF B2)", "Arabic (Native)"]
  };

  const experience = [
    {
      company: "PwC France & Maghreb",
      position: "AI & Data Consultant",
      period: "Feb 2025 – Present",
      summary:
        "Enterprise AI consulting for banking and regulatory clients, focused on Generative AI, RAG, IFRS 9 and risk management intelligence.",
      achievements: [
        "Designed and deployed enterprise Generative AI applications for financial services and regulatory consulting.",
        "Built RAG systems with semantic search across 100+ PDF and web sources for high-value document intelligence.",
        "Developed multi-agent AI workflows for KPI validation, financial analysis, and risk assessment.",
        "Supported IFRS 9 and risk management use cases through AI-driven regulatory transformation."
      ],
      techStack: ["Python", "SQL", "Azure OpenAI", "LLMs", "RAG", "LangChain", "FAISS", "ChromaDB", "Power BI", "Git"]
    },
    {
      company: "SFM Group",
      position: "Data Science Intern",
      period: "Jun 2024 – Jul 2024",
      summary: "Built production-ready time-series AI workflows for industrial energy anomaly detection.",
      achievements: [
        "Developed an LSTM model to detect anomalies in industrial energy consumption.",
        "Built preprocessing pipelines for large-scale time-series datasets.",
        "Improved detection accuracy and reduced false positives by 15–20%."
      ],
      techStack: ["Python", "TensorFlow", "Pandas", "NumPy", "LSTM", "Matplotlib"]
    },
    {
      company: "SOCOOPEC",
      position: "Data Analyst Intern",
      period: "Jun 2023",
      summary: "Delivered automated analytics and executive KPI reporting for operational performance tracking.",
      achievements: [
        "Performed statistical analysis on business data using R.",
        "Designed KPI dashboards for management performance monitoring.",
        "Automated reporting workflows to accelerate data-driven decisions."
      ],
      techStack: ["R", "ggplot2", "dplyr", "Power BI", "Excel"]
    }
  ];

  return (
    <div className="scroll-smooth">
      {/* Navigation Header */}
      <header
        className="fixed top-0 w-full z-50 bg-paper text-ink shadow-md"
        style={{
          backgroundColor: "var(--paper)",
        }}
      >
        <nav className="container flex items-center justify-between h-16 px-4 md:px-8" style={{ maxWidth: "var(--maxw)" }}>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-lg" style={{ fontFamily: "var(--font-display)" }}>
              Eya Sayari's Portfolio
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="transition-colors hover:text-[var(--accent)]" style={{ color: "var(--ink-soft)" }}>
              About
            </a>
            <a href="#experience" className="transition-colors hover:text-[var(--accent)]" style={{ color: "var(--ink-soft)" }}>
              Experience
            </a>
            <a href="#projects" className="transition-colors hover:text-[var(--accent)]" style={{ color: "var(--ink-soft)" }}>
              Projects
            </a>
            <a href="#testimonials" className="transition-colors hover:text-[var(--accent)]" style={{ color: "var(--ink-soft)" }}>
              Testimonials
            </a>
            <a href="#contact" className="transition-colors hover:text-[var(--accent)]" style={{ color: "var(--ink-soft)" }}>
              Contact
            </a>
          </div>
          <Button
            variant="default"
            className="btn-primary"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-foreground)", borderColor: "var(--accent)" }}
            onClick={() => {
              const link = document.createElement("a");
              link.href = "/images/cv.pdf";
              link.download = "Eya_Sayari_CV.pdf";
              link.click();
            }}
          >
            <Download className="w-4 h-4 mr-2" />
            CV
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 overflow-hidden" style={{ backgroundColor: "var(--paper)" }}>
        <div className="container px-4 md:px-8" style={{ maxWidth: "var(--maxw)" }}>
          <div className="grid grid-cols-1 gap-12 items-center justify-items-center text-center md:grid-cols-[auto_1fr] md:text-left md:justify-items-center">
            <div className="fade-in flex items-center justify-center">
              <div
              className="h-40 w-40 rounded-full overflow-hidden shadow-2xl"
              style={{
                boxShadow: "0 30px 90px rgba(37, 99, 235, 0.2)",
                border: "4px solid rgba(37, 99, 235, 0.3)",
              }}
            >
                <img
                  src="/images/31e26b98-e984-4eaa-8a83-7b1bedf296cd.jpg"
                  alt="Eya Sayari"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: 'center 12%' }}
                />
              </div>
            </div>
            <div className="fade-in max-w-2xl">
              <p className="text-6xl md:text-7xl font-extrabold mb-3 tracking-tighter text-[var(--accent)]" style={{ color: "var(--accent)" }}>
                Hi
              </p>
              <h1
                className="text-5xl md:text-6xl font-bold mb-4 leading-tight"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
              >
                I am Eya Sayari
              </h1>
              <p className="text-xl font-semibold mb-6" style={{ color: "var(--accent)" }}>
                Data Scientist & AI Engineer | Generative AI | Machine Learning | Data Science
              </p>
              <p className="text-lg mb-8 leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                Data Scientist & AI Engineer passionate about building intelligent, data-driven solutions using Machine Learning, Deep Learning, NLP, and Large Language Models. I transform complex data into scalable AI applications that solve real-world problems and deliver measurable impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  className="btn-primary"
                  style={{ backgroundColor: "var(--accent)", color: "var(--accent-foreground)" }}
                  onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                >
                  View My Work
                </Button>
                <Button
                  variant="outline"
                  className="btn-secondary"
                  style={{ borderColor: "var(--line)", color: "var(--ink)" }}
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="flex justify-center mt-12 animate-bounce">
          <ChevronDown className="w-6 h-6" style={{ color: "var(--steel)" }} />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20" style={{ backgroundColor: "var(--paper-dim)" }}>
        <div className="container px-4 md:px-8" style={{ maxWidth: "var(--maxw)" }}>
          <h2
            className="text-4xl md:text-5xl font-bold mb-12"
            style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
          >
            About Me
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="card-elevated p-6" style={{ backgroundColor: "var(--paper)", borderColor: "var(--line)" }}>
              <h3 className="text-xl font-bold mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-display)" }}>
                Who I Am
              </h3>
              <p className="text-base leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                AI & Data Consultant with an Engineering Degree in Statistics, Mathematics, Finance and Artificial Intelligence, delivering end-to-end Generative AI and Machine Learning solutions at PwC France & Maghreb. Specialized in RAG systems, multi-agent architectures, and AI product lifecycle management for regulated financial services clients.
              </p>
            </Card>

            <Card className="card-elevated p-6" style={{ backgroundColor: "var(--paper)", borderColor: "var(--line)" }}>
              <h3 className="text-xl font-bold mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-display)" }}>
                 What I Build
              </h3>
              <ul className="space-y-3 text-base" style={{ color: "var(--ink-soft)" }}>
                <li>• Multi-agent AI pipelines for financial analysis and risk scoring</li>
                <li>• Regulatory & compliance AI tools for banking and financial services clients</li>
                <li>• Time-series anomaly detection models for industrial data</li>
                <li>• End-to-end GenAI products from architecture to measurable business impact</li>
              </ul>
            </Card>

            <Card className="card-elevated p-6" style={{ backgroundColor: "var(--paper)", borderColor: "var(--line)" }}>
              <h3 className="text-xl font-bold mb-4" style={{ color: "var(--steel)", fontFamily: "var(--font-display)" }}>
                 My Goal
              </h3>
              <p className="text-base leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                To bridge AI research and enterprise needs by creating scalable, reliable, and production-ready AI solutions that deliver measurable business value.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20" style={{ backgroundColor: "var(--paper)" }}>
        <div className="container px-4 md:px-8" style={{ maxWidth: "var(--maxw)" }}>
          <h2
            className="text-4xl md:text-5xl font-bold mb-12"
            style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
          >
            Professional Experience
          </h2>
          <div className="space-y-6">
            {experience.map((exp, idx) => (
              <Card
                key={idx}
                className="experience-card card-elevated p-6 reveal-on-scroll"
                style={{
                  backgroundColor: "var(--paper-dim)",
                  borderLeft: `4px solid var(--steel)`,
                  borderColor: "var(--line)",
                }}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div>
                      <h3
                        className="card-title text-2xl font-bold"
                        style={{ color: "var(--ink)", fontFamily: "var(--font-display)" }}
                      >
                        {exp.position}
                      </h3>
                      <p className="mt-2 font-semibold" style={{ color: "var(--steel)" }}>
                        {exp.company}
                      </p>
                    </div>
                    <span style={{ color: "var(--ink-soft)", fontSize: "0.875rem" }}>
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-base leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                    {exp.summary}
                  </p>

                  <div className="grid gap-3 text-sm leading-relaxed text-[#D4D4D4]">
                    {exp.achievements.map((achievement) => (
                      <div key={achievement} className="flex gap-3">
                        <span className="text-[var(--accent)]" style={{ lineHeight: 1.2 }}>
                          •
                        </span>
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>

                  {exp.techStack ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
                      {exp.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="tech-badge text-xs font-medium"
                          style={{
                            backgroundColor: "rgba(37, 99, 235, 0.12)",
                            color: "var(--ink)",
                            padding: "0.55rem 0.9rem",
                            borderRadius: "9999px",
                            border: "1px solid rgba(37, 99, 235, 0.22)",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}

                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 reveal-on-scroll" style={{ backgroundColor: "var(--paper-dim)" }}>
        <div className="container px-4 md:px-8" style={{ maxWidth: "var(--maxw)" }}>
          <h2
            className="text-4xl md:text-5xl font-bold mb-8"
            style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
          >
            Key Projects
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="card-elevated overflow-hidden flex flex-col"
                style={{ backgroundColor: "var(--paper)", borderColor: "var(--line)" }}
              >
                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)] font-semibold mb-2">
                      {project.role}
                    </p>
                    <h3 className="text-xl font-bold" style={{ color: "var(--ink)", fontFamily: "var(--font-display)" }}>
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-sm mb-4" style={{ color: "var(--ink-soft)" }}>
                    {project.description}
                  </p>
                  <div className="mb-4 space-y-2">
                    {project.bullets.map((bullet, idx) => (
                      <p key={idx} className="text-sm leading-6" style={{ color: "var(--ink-soft)" }}>
                        • {bullet}
                      </p>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 rounded-sm transition duration-300 hover:bg-white/20 hover:shadow-lg hover:text-[var(--accent)]"
                        style={{ backgroundColor: "rgba(37,99,235,0.1)", color: "var(--accent)", border: "1px solid rgba(37,99,235,0.22)" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 cert-section" style={{ backgroundColor: "var(--paper-dim)" }}>
        <div className="container px-4 md:px-8" style={{ maxWidth: "var(--maxw)" }}>
          <div className="mt-14">
            <h3 className="text-2xl md:text-3xl font-semibold mb-8" style={{ color: "var(--ink)" }}>
              Certificates
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificateFiles.map((file) => (
                <Card
                  key={file.id}
                  className="card-elevated p-6 certificate-file-card"
                >
                  <div className="flex items-center justify-between mb-4 gap-4">
                    <a href={file.file} target="_blank" rel="noreferrer" className="group block flex-1">
                      <img
                        src={`/images/certif-thumbs/${file.file.split('/').pop()?.replace('.pdf', '-thumb.png')}`}
                        alt={`${file.label} thumbnail`}
                          className="mb-4 w-full rounded-3xl border border-[rgba(37,99,235,0.18)] shadow-[0_20px_60px_rgba(37,99,235,0.18)] transition-transform duration-300 group-hover:-translate-y-1"
                      />
                    </a>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(37,99,235,0.12)] text-[var(--accent)]">
                      PDF
                    </span>
                  </div>
                  <div className="mb-4">
                    <h4 className="text-lg font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-display)" }}>
                      {file.label}
                    </h4>
                    <p className="text-xs uppercase tracking-[0.24em] text-[var(--accent)] mt-2">
                      PDF Certificate
                    </p>
                  </div>
                  <a
                    href={file.file}
                    target="_blank"
                    rel="noreferrer"
                    className="cert-link inline-flex items-center justify-center rounded-full px-4 py-3 text-sm font-semibold"
                  >
                    View PDF
                  </a>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="achievements" className="py-20 achievement-section">
        <div className="container px-4 md:px-8" style={{ maxWidth: "var(--maxw)" }}>
          <div className="mb-10 max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-1.5 w-16 rounded-full bg-[var(--accent)]"></span>
              <span className="text-xs uppercase tracking-[0.24em] text-[var(--accent)]">
                Strategic highlights
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
            >
              Recognition & Credentials
            </h2>
            <p className="text-lg leading-8" style={{ color: "var(--ink-soft)" }}>
              A curated view of awards, academic strength, and multilingual readiness for global AI and data roles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="card-elevated achievement-card p-6" style={{ backgroundColor: "var(--paper-dim)", borderColor: "var(--line)" }}>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-[rgba(37,99,235,0.08)] text-[var(--accent)]">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-display)" }}>
                AI Innovation Award
              </h3>
              <p className="text-sm leading-7 mb-5" style={{ color: "var(--ink-soft)" }}>
                2nd place in the PwC AI Hackathon for a rapid, high-value AI prototype in regulatory intelligence.
              </p>
              <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                Recognized for product-driven innovation, team leadership, and fast prototyping.
              </p>
            </Card>

            <Card className="card-elevated achievement-card p-6" style={{ backgroundColor: "var(--paper-dim)", borderColor: "var(--line)" }}>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-[rgba(37,99,235,0.08)] text-[var(--accent)]">
                <GraduationCap className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-display)" }}>
                Engineering Credentials
              </h3>
              <p className="text-sm leading-7 mb-5" style={{ color: "var(--ink-soft)" }}>
                Completed a rigorous engineering program with a focus on statistics, data science, and machine learning.
              </p>
              <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                Applied analytics and predictive modeling to real-world finance and AI challenges.
              </p>
            </Card>

            <Card className="card-elevated achievement-card p-6" style={{ backgroundColor: "var(--paper-dim)", borderColor: "var(--line)" }}>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-[rgba(37,99,235,0.08)] text-[var(--accent)]">
                <Globe className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-display)" }}>
                Multilingual Readiness
              </h3>
              <ul className="text-sm space-y-3 mb-5" style={{ color: "var(--ink-soft)" }}>
                <li>DELF B2 – French</li>
                <li>TOEIC B2 – English</li>
                <li>German B1</li>
              </ul>
              <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                Ready to support international teams and cross-border AI projects.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20" style={{ backgroundColor: "var(--paper)" }}>
        <div className="container px-4 md:px-8" style={{ maxWidth: "var(--maxw)" }}>
          <h2
            className="text-4xl md:text-5xl font-bold mb-12"
            style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
          >
            What They Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="card-elevated p-6"
                style={{ backgroundColor: "var(--paper-dim)", borderColor: "var(--line)" }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-current"
                      style={{ color: "var(--accent)" }}
                    />
                  ))}
                </div>
                <p className="mb-4 italic" style={{ color: "var(--ink-soft)" }}>
                  "{testimonial.text}"
                </p>
                <p className="font-semibold" style={{ color: "var(--accent)" }}>
                  {testimonial.author}
                </p>
                <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
                  {testimonial.company}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <SkillsSection skills={skills} />

      {/* Contact Section */}
      <section id="contact" className="py-20" style={{ backgroundColor: "var(--background)" }}>
        <div className="container px-4 md:px-8 text-center" style={{ maxWidth: "var(--maxw)" }}>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
          >
            Let's Work Together
          </h2>
          <p className="text-lg mb-12 max-w-2xl mx-auto" style={{ color: "var(--ink-soft)" }}>
            Interested in collaboration or discussing your AI and data challenges? Get in touch!
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center mb-12">
            <a
              href="mailto:eyasayari11@gmail.com"
              className="btn-primary flex items-center justify-center gap-2"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-foreground)" }}
            >
              <Mail className="w-4 h-4" />
              eyasayari11@gmail.com
            </a>
            <a
              href="tel:+21694230970"
              className="btn-primary flex items-center justify-center gap-2"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-foreground)" }}
            >
              <Phone className="w-4 h-4" />
              +216 94 230 970
            </a>
            <a
              href="https://www.linkedin.com/in/eya-sayari-83a447251/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center justify-center gap-2"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-foreground)" }}
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
          <Button
            variant="default"
            style={{ backgroundColor: "var(--amber)", color: "var(--background)", borderColor: "var(--amber)" }}
            onClick={() => {
              const link = document.createElement("a");
              link.href = "/images/cv.pdf";
              link.download = "Eya_Sayari_CV.pdf";
              link.click();
            }}
          >
            <Download className="w-4 h-4 mr-2" />
            Download CV
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8" style={{ backgroundColor: "var(--background)" }}>
        <div className="container px-4 md:px-8 text-center" style={{ maxWidth: "var(--maxw)" }}>
          <p style={{ color: "var(--ink-soft)" }}>
            © 2025 Eya Sayari. All rights reserved. | AI & Data Consultant
          </p>
        </div>
      </footer>
    </div>
  );
}
