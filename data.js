/* ==========================================================
   PORTFOLIO DATA — edit everything about you in this one file.
   ========================================================== */
const PROFILE = {
  firstName: "Manish",
  lastName: "Reddy",
  fullName: "Bhooma Manish Reddy",
  roles: ["AI / ML Engineer", "CS Undergrad", "Full-Stack Builder"],
  headline: ["I build AI that stays", "grounded", "in evidence."], // middle word is the italic accent
  bio: "Third-year Computer Science undergraduate at Vardhaman College of Engineering, building intelligent systems with Retrieval-Augmented Generation, NLP and graph-based deep learning — and looking for an AI/ML internship to ship them on real-world problems.",
  location: "Hyderabad, India",
  email: "manishreddy1767@gmail.com",
  github: "https://github.com/manishreddy1767",  // TODO: confirm username
  linkedin: "https://www.linkedin.com/in/manish-reddy-70ab3b34a/",
  resume: "assets/Manish_Reddy_Resume.pdf",      // drop your résumé PDF at this path

  stats: [
    { value: 9.03, decimals: 2, suffix: "",  label: "CGPA / 10" },
    { value: 2,    decimals: 0, suffix: "",  label: "Internships" },
    { value: 4,    decimals: 0, suffix: "",  label: "Certifications" },
  ],

  /* Hero code card — tabs shown in the editor */
  snippets: {
    "greeting.py": [
      [["kw","class "],["fn","Manish"],["p",":"]],
      [["p","    "],["kw","def "],["fn","__init__"],["p","(self):"]],
      [["p","        self.role   = "],["str","\"AI/ML Engineer\""]],
      [["p","        self.studies = "],["str","\"B.Tech CSE @ Vardhaman\""]],
      [["p","        self.cgpa   = "],["num","9.03"]],
      [["p","        self.stack  = ["],["str","\"Python\""],["p",", "],["str","\"PyTorch\""],["p",", "],["str","\"RAG\""],["p","]"]],
      [],
      [["p","    "],["kw","def "],["fn","greet"],["p","(self):"]],
      [["p","        "],["kw","return "],["str","\"Hi, I'm Manish 👋\""]],
      [],
      [["cm","# >>> open_to = 'AI/ML internships'"]],
    ],
    "coffee.py": [
      [["kw","import "],["p","time"]],
      [],
      [["kw","def "],["fn","productivity"],["p","(cups: "],["kw","int"],["p",") -> "],["kw","str"],["p",":"]],
      [["p","    "],["kw","if "],["p","cups == "],["num","0"],["p",":"]],
      [["p","        "],["kw","return "],["str","\"404: motivation not found\""]],
      [["p","    "],["kw","while "],["p","cups > "],["num","0"],["p",":"]],
      [["p","        "],["fn","train_model"],["p","(epochs="],["num","1"],["p",")"]],
      [["p","        cups -= "],["num","1"]],
      [["p","    "],["kw","return "],["str","\"model converged ☕\""]],
    ],
    "verify_claims.py": [
      [["kw","def "],["fn","answer"],["p","(query):"]],
      [["p","    docs   = "],["fn","adaptive_retrieve"],["p","(query)"]],
      [["p","    draft  = "],["fn","llm"],["p","(query, context=docs)"]],
      [["p","    claims = "],["fn","split_into_claims"],["p","(draft)"]],
      [],
      [["p","    "],["kw","for "],["p","c "],["kw","in "],["p","claims:"]],
      [["p","        "],["kw","if not "],["fn","supported"],["p","(c, docs):"]],
      [["p","            "],["fn","flag_hallucination"],["p","(c)"],["cm","  # 🚩"]],
      [],
      [["p","    "],["kw","return "],["p","draft "],["cm","# grounded ✓"]],
    ],
  },

  /* 02 — Engineering Toolkit (level = 0..100, self-assessed — tweak freely) */
  toolkit: [
    { name: "Python",                 tag: "Language",   level: 90 },
    { name: "Machine Learning",       tag: "AI / ML",    level: 85 },
    { name: "Deep Learning · PyTorch",tag: "AI / ML",    level: 78 },
    { name: "NLP · RAG · GenAI",      tag: "AI / ML",    level: 80 },
    { name: "Data Science Stack",     tag: "NumPy · Pandas · Matplotlib", level: 85 },
    { name: "Java · C++ · C",         tag: "Language",   level: 75 },
    { name: "Web · React · Node.js",  tag: "Full-Stack", level: 75 },
    { name: "SQL · MySQL · PostgreSQL", tag: "Database", level: 78 },
  ],

  /* 03 — Selected Work (ordered by relevance for AI-engineer roles) */
  projects: [
    {
      category: "LLMs · RAG · Evaluation",
      year: "2026",
      title: "Claim-Aware Adaptive RAG",
      problem: "LLMs hallucinate — they state unsupported facts with full confidence, and standard RAG can't tell which sentences are actually backed by evidence.",
      proof: "An adaptive retrieval pipeline that verifies every generated claim against retrieved documents, flags unsupported statements, and scores responses on factual accuracy, evidence coverage and hallucination detection.",
      stack: ["Python", "LLMs", "RAG", "NLP", "Vector Search"],
      link: "https://github.com/manishreddy1767/claim-aware-adaptive-rag",
    },
    {
      category: "AI Security · GNNs",
      year: "2026",
      title: "CodeSentinel AI",
      problem: "Security vulnerabilities in C/C++ code hide in program structure and data flow that text-only scanners miss.",
      proof: "A vulnerability-detection and code-review platform trained on PrimeVul that fuses AST, CFG and DFG graphs with GraphCodeBERT embeddings in a Graph Neural Network, adding LLM-assisted review and static analysis for explainable results.",
      stack: ["PyTorch", "PyTorch Geometric", "GNNs", "GraphCodeBERT", "LLMs"],
      link: "https://github.com/manishreddy1767/codesentinel-ai",
    },
    {
      category: "AI Agents · Local LLM",
      year: "2026",
      title: "SkillPilot AI",
      problem: "Career tools want your data in the cloud and give generic advice — there's no private assistant that knows your real skills, goals and gaps.",
      proof: "A Windows desktop agent (v2.1) running a local LLM (Qwen3 via Ollama) with every outside connection blocked: it maps 100+ skills to 22 roles, matches you to saved jobs, tailors résumés without inventing skills, plans goals as an agent, and takes typed or offline voice commands.",
      stack: ["TypeScript", "Electron", "Ollama", "Local LLM", "AI Agents", "Voice"],
      link: "https://github.com/manishreddy1767/skillpilot-ai",
    },
    {
      category: "Product · Full-Stack",
      year: "2026",
      title: "CareNest",
      problem: "Families caring for aging parents from far away juggle medicines, appointments, caregivers and costs across scattered chats and notes.",
      proof: "A shared care platform with role-based care circles, confirmed medicine doses with refill and escalation alerts, appointments, caregiver visits, health readings with charts, printable doctor reports and shared expenses — in English, Hindi, Telugu and Tamil, with a large-text Simple view for parents.",
      stack: ["TypeScript", "Role-based Access", "i18n", "Docker"],
      link: "https://github.com/manishreddy1767/CareNest",
    },
  ],

  /* 04 — Skill Network (click a domain node to expand) */
  skillGraph: [
    { name: "AI / ML",     skills: ["Machine Learning", "Deep Learning", "NLP", "Generative AI", "RAG", "GNNs", "Computer Vision", "AI Agents"] },
    { name: "Languages",   skills: ["Python", "Java", "C++", "C", "SQL", "TypeScript"] },
    { name: "Libraries",   skills: ["PyTorch", "PyG", "scikit-learn", "NumPy", "Pandas", "Matplotlib"] },
    { name: "Web",         skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Electron"] },
    { name: "Databases",   skills: ["MySQL", "PostgreSQL"] },
    { name: "Tools",       skills: ["Git", "GitHub", "VS Code", "Jupyter", "Colab", "Vercel", "Ollama", "Docker"] },
  ],

  /* 05 — Internship experience (images live in assets/experience/) */
  experience: [
    {
      role: "Data Science Intern", org: "AISPRY", when: "Oct 2026 — Jan 2027", mode: "3 months",
      image: "assets/experience/aispry.svg", imageAlt: "Illustration of an image-annotation tool labelling cars and people",
      points: [
        "Labelled real-world image data to industry standards, learning how annotation quality drives model quality.",
        "Explored modern computer vision technologies and how they move from research to production.",
        "Applied computer vision techniques to real-world data, turning raw images into model-ready datasets.",
        "Understood client-level project management — requirements, timelines, quality reviews and delivery.",
      ],
      stack: ["Data Science", "Computer Vision", "Data Labelling", "Python", "Client Projects"],
    },
    {
      role: "Full Stack Development Intern", org: "Thiranex", when: "13 Jul — 12 Aug 2026", mode: "Remote", status: "Completed",
      certificate: "assets/certificates/thiranex-internship.pdf", certificateId: "THX-JUL1326-280",
      image: "assets/experience/thiranex.svg", imageAlt: "Illustration of an e-commerce storefront with checkout and a task board",
      points: [
        "Developed e-commerce websites with integrated payment gateways — product catalogue, cart, checkout and order flows.",
        "Developed a task management application with authentication and full create, update and delete workflows.",
        "Developed a responsive personal portfolio website and shipped it through GitHub and Vercel.",
      ],
      stack: ["React", "Node.js", "PostgreSQL", "Payment Gateway", "Vercel"],
    },
  ],

  /* 05 — Education timeline */
  timeline: [
    { when: "2024 — 2028", title: "B.Tech, Computer Science & Engineering", org: "Vardhaman College of Engineering, Hyderabad", status: "Current", text: "CGPA 9.03 / 10. Focused on machine learning, NLP and generative AI." },
    { when: "2022 — 2024", title: "Intermediate (MPC)", org: "Narayana Junior College, Madeenaguda", status: "Completed", text: "Scored 97.2% — Telangana State Board of Intermediate Education." },
    { when: "2022", title: "Secondary Education", org: "Vibgyor International School, Hyderabad", status: "Completed", text: "CGPA 9.50 / 10 — Telangana State Board of Secondary Education." },
  ],

  /* 06 — Achievements */
  achievements: [
    { icon: "🥇", title: "Winner — DSA Hackathon", event: "SOLVEX · Think, Solve, Excel", year: "Aug 2026",
      detail: "Won the DSA Hackathon at SOLVEX, organised by the Industry Institute Interaction Cell with IEEE SYSC, IEEE CS, IEEE HKN and the CSE department at Vardhaman College of Engineering (5 August 2026).",
      link: "assets/certificates/solvex-dsa-hackathon-winner.png" },
    { icon: "🏆", title: "National Finalist", event: "HackIndia National Hackathon", year: "2025",
      detail: "Reached the national finals of HackIndia, one of India's largest student hackathons." },
    { icon: "⚡", title: "Hackathon Participant", event: "Vynedam Talent Hunt 2K26", year: "Jul 2026",
      detail: "Competed in a 36-hour national hackathon (4–5 July 2026) organised by Vynedam Group of Industries with Devnovate and HackWithIndia." },
    { icon: "🚀", title: "Hackathon Participant", event: "HackWithHyderabad 3.0", year: "Oct 2026",
      detail: "Took part in an 8-hour technology hackathon by Hack With India × Devnovate, held at the Microsoft Office, Hyderabad on 3 October 2026.",
      link: "assets/certificates/hackwithhyderabad-3.pdf" },
  ],

  /* 06 — Coding profiles */
  codingProfiles: [
    { platform: "LeetCode",      handle: "manishreddy1767", color: "#ffa116", url: "https://leetcode.com/u/manishreddy1767/" },
    { platform: "CodeChef",      handle: "manishreddy018",  color: "#c99a6b", url: "https://www.codechef.com/users/manishreddy018" },
    { platform: "GeeksforGeeks", handle: "manishre78ok",    color: "#2f8d46", url: "https://www.geeksforgeeks.org/profile/manishre78ok" },
    { platform: "HackerRank",    handle: "manishreddy1767", color: "#00ea64", url: "https://www.hackerrank.com/profile/manishreddy1767" },
  ],

  /* 06 — Certifications (put PDFs in assets/certificates/ to make "view" links work) */
  certifications: [
    { issuer: "DeepLearning.AI · Stanford Online", title: "Machine Learning Specialization", date: "Nov 2026",
      detail: "3 courses with Andrew Ng: supervised learning, advanced learning algorithms, unsupervised learning, recommenders & reinforcement learning.",
      link: "https://coursera.org/verify/specialization/QAYR66NX2ZY4", linkLabel: "Verify" },
    { issuer: "NPTEL · IIT Kharagpur", title: "Programming in Java — Elite", date: "Jul–Oct 2025",
      detail: "12-week course, consolidated score 86% (assignments 24/25, proctored exam 61.76/75).",
      link: "assets/certificates/nptel-java.pdf", linkLabel: "View" },
    { issuer: "Deloitte · Forage", title: "Data Analytics Job Simulation", date: "Jul 2026",
      detail: "Practical tasks in data analysis and forensic technology.",
      link: "assets/certificates/deloitte-data-analytics.pdf", linkLabel: "View" },
    { issuer: "Cisco Networking Academy", title: "Data Science Essentials with Python", date: "Jun 2026",
      detail: "Data wrangling, analysis and visualisation fundamentals in Python.",
      link: "assets/certificates/cisco-data-science.pdf", linkLabel: "View" },
  ],

  /* Nova chat companion.
     Leave endpoint empty to answer from this file only.
     To use Gemini, deploy worker/nova-worker.js on Cloudflare (see README)
     and paste its URL here — NEVER put the Gemini API key itself in this file. */
  nova: {
    endpoint: "",   // e.g. "https://nova.<your-subdomain>.workers.dev"
  },

  /* 07 — About */
  about: [
    "I'm a Computer Science undergraduate in Hyderabad who got hooked on machine learning by a simple question: how do you make a model you can actually trust? That question drives most of what I build — from catching LLM hallucinations claim by claim to finding security flaws hidden in a program's graph structure.",
    "I like working across the stack: training models in PyTorch, then wrapping them in real interfaces with React and Node.js. I learn by finishing things — courses like Andrew Ng's Machine Learning Specialization, NPTEL's Java (Elite), and projects that go all the way to deployment. Right now I'm looking for an AI/ML internship where I can contribute to real-world systems.",
  ],
};
