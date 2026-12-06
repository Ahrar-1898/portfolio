/* ==========================================================
  ALL YOUR CONTENT LIVES HERE.
  Edit text, add a project, add a job — no HTML changes needed.
   ========================================================== */
const SITE = {
  name: "Ahrar Ahmad",
  role: "AI / ML Developer",
  location: "Noida Extension, India",
  resumePath: "assets/resume.pdf",

  nav: [
    { label: "Home",       href: "#top" },
    { label: "Projects",   href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills",     href: "#skills" },
    { label: "Education",  href: "#education" },
    { label: "Contact",    href: "#contact" }
  ],

  hero: {
    title: "Ahrar Ahmad",
    tagline: "AI / ML Developer",
    intro: "Turning data and ideas into practical AI applications. I build with Python, machine learning, and generative AI—from transcript-aware chatbots to prediction APIs.",
    buttons: [
      { label: "View My Work", href: "#projects", primary: true, icon: "arrow" },
      { label: "Download Resume", resume: true, icon: "download" }
    ],
    glance: [
      { label: "Currently", value: "AI Intern · Zee Media" },
      { label: "Focus",     value: "Generative AI & backend" },
      { label: "Education", value: "B.Tech, Computer Science · 2027" }
    ]
  },

  /* ADD A PROJECT: copy one block, paste it, change the text. */
  projects: [
    {
      category: "Retrieval-augmented generation",
      title: "YouTube AI Chatbot",
      subtitle: "A conversational way to explore video content.",
      description: "Built a Q&A chatbot that retrieves relevant video transcript context with FAISS and HuggingFace embeddings, then generates answers with an Ollama-powered LLM.",
      tags: ["Python", "LangChain", "RAG", "FAISS", "FastAPI"],
      links: [ /* { label: "GitHub", href: "https://github.com/Ahrar-1898/..." } */ ]
    },
    {
      category: "Applied machine learning",
      title: "Insurance Premium Prediction",
      subtitle: "From raw data to a deployed prediction service.",
      description: "Prepared data, engineered features, trained and evaluated regression models with Scikit-learn, and deployed the application with FastAPI / Streamlit and Docker.",
      tags: ["Scikit-learn", "Pandas", "FastAPI", "Streamlit", "Docker"],
      links: []
    },
    {
      category: "Natural language processing",
      title: "Email & SMS Spam Classifier",
      subtitle: "Classifying messages with a practical NLP pipeline.",
      description: "Implemented NLTK text preprocessing and TF-IDF feature extraction, then integrated the trained classifier into an interactive Streamlit interface using Pickle.",
      tags: ["Python", "NLTK", "TF-IDF", "Scikit-learn", "Streamlit"],
      links: []
    }
  ],

  /* ADD A JOB: copy one block. Set current:false for past roles. */
  experience: [
    {
      company: "Zee Media Corporation Limited",
      role: "AI Intern",
      period: "Current",
      current: true,
      description: "AI internship at Zee Media Corporation Limited."
    },
    {
      company: "Minds Task Technologies Pvt. Ltd.",
      role: "AI/ML & Web Development Intern",
      period: "Previous",
      current: false,
      description: "AI/ML and web development internship at Minds Task Technologies Pvt. Ltd."
    }
  ],

  skills: [
    { group: "Programming & Data", items: ["Python", "MySQL", "Pandas", "NumPy", "Matplotlib"] },
    { group: "Generative AI & NLP", items: ["LangChain", "RAG", "LLMs", "NLP", "Transformers","MCP"] },
    { group: "Machine Learning", items: ["Scikit-learn", "XGBoost", "PCA", "Classification", "Regression"] },
    { group: "Backend & Tools", items: ["FastAPI", "Flask", "Streamlit", "Docker", "Git", "GitHub"] },
    { group: "Deep Learning", items: ["Perceptrons", "Neural Networks", "Backpropagation", "LSTMs"] },
    { group: "Currently Exploring", items: ["Google ADK", "Advanced RAG",, "Agentic AI", "LLM Evaluation"] }
  ],

  education: {
    degrees: [
      {
        title: "B.Tech in Computer Science and Engineering",
        school: "IEC Engineering College & Technology",
        detail: "2023–2027 · CGPA 7.12"
      }
    ],
    certifications: [
      "AI/ML & Web Development Intern — Minds Task Technologies",
      "Advanced Excel & Power BI — Dreamvessels Technology",
      "Python — CEC"
    ]
  },

  contact: {
    text: "For internship opportunities, entry-level AI/ML roles, or a conversation about my work.",
    email: "ahrarsiddiqui74@gmail.com",
    phone: "+91 9161131898",
    links: [
      { label: "GitHub",   href: "https://github.com/Ahrar-1898" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ahrar-ahmad123/" }
    ],
    /* Optional: paste a Formspree/Getform URL to receive form messages by email.
       Leave "" and the form opens the visitor's email app instead. */
    formEndpoint: ""
  },

  footer: `© ${new Date().getFullYear()} Ahrar Ahmad`
};
