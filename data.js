/* ==========================================================
   PORTFOLIO DATA — edit everything about you in this one file.
   ========================================================== */
const PROFILE = {
  firstName: "Manish",
  lastName: "Reddy",
  fullName: "Bhooma Manish Reddy",
  initials: "MR",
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
    { value: 6,    decimals: 0, suffix: "",  label: "Projects Built" },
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

  /* 03 — Selected Work */
  projects: [
    {
      category: "LLMs · RAG",
      year: "2026",
      title: "Claim-Aware Adaptive RAG",
      problem: "LLMs hallucinate — they state unsupported facts with full confidence, and standard RAG can't tell which sentences are actually backed by evidence.",
      proof: "An adaptive retrieval pipeline that verifies every generated claim against retrieved documents, flags unsupported statements, and scores responses on factual accuracy, evidence coverage and hallucination detection.",
      stack: ["Python", "NLP", "LLMs", "RAG", "Vector Search"],
      link: "https://github.com/manishreddy1767",
    },
    {
      category: "AI Security · GNNs",
      year: "2026",
      status: "In progress",
      title: "CodeSentinel AI",
      problem: "Security vulnerabilities in C/C++ code hide in program structure and data flow that text-only scanners miss.",
      proof: "A hybrid detector trained on PrimeVul that fuses AST, CFG and DFG graphs with GraphCodeBERT embeddings in a Graph Neural Network, plus static analysis for explainable vulnerability classification.",
      stack: ["PyTorch", "PyTorch Geometric", "GNNs", "GraphCodeBERT"],
      link: "https://github.com/manishreddy1767",
    },
    {
      category: "Full-Stack · Internship",
      year: "2026",
      title: "StudyGroup & TaskFlow",
      problem: "Students and teams need simple places to organise study groups and track tasks together.",
      proof: "Full-stack apps with authentication, CRUD workflows and responsive UIs, versioned on GitHub and deployed on Vercel during the Thiranex internship.",
      stack: ["React", "Node.js", "PostgreSQL", "Vercel"],
      link: "https://github.com/manishreddy1767",
    },
    {
      category: "Full-Stack · Internship",
      year: "2026",
      title: "BlogsHere & ThiraMart",
      problem: "A blogging platform and an e-commerce storefront — two classic products that test end-to-end web skills.",
      proof: "Built publishing, product and cart flows with authenticated users and responsive layouts using React, Node.js and PostgreSQL.",
      stack: ["React", "Node.js", "PostgreSQL", "JavaScript"],
      link: "https://github.com/manishreddy1767",
    },
  ],

  /* 04 — Skill Network (click a domain node to expand) */
  skillGraph: [
    { name: "AI / ML",     skills: ["Machine Learning", "Deep Learning", "NLP", "Generative AI", "RAG", "GNNs"] },
    { name: "Languages",   skills: ["Python", "Java", "C++", "C", "SQL"] },
    { name: "Libraries",   skills: ["PyTorch", "PyG", "scikit-learn", "NumPy", "Pandas", "Matplotlib"] },
    { name: "Web",         skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"] },
    { name: "Databases",   skills: ["MySQL", "PostgreSQL"] },
    { name: "Tools",       skills: ["Git", "GitHub", "VS Code", "Jupyter", "Colab", "Vercel"] },
  ],

  /* 05 — Career / Education timeline */
  timeline: [
    { when: "2024 — 2028", title: "B.Tech, Computer Science & Engineering", org: "Vardhaman College of Engineering, Hyderabad", status: "Current", text: "CGPA 9.03 / 10. Focused on machine learning, NLP and generative AI." },
    { when: "Jul — Aug 2026", title: "Full Stack Development Intern", org: "Thiranex · Remote", status: "Completed", text: "Built StudyGroup, TaskFlow, BlogsHere and ThiraMart with React, Node.js and PostgreSQL — auth, CRUD and responsive UIs, deployed via GitHub + Vercel." },
    { when: "2022 — 2024", title: "Intermediate (MPC)", org: "Narayana Junior College, Madeenaguda", status: "Completed", text: "Scored 97.2% — Telangana State Board of Intermediate Education." },
    { when: "2022", title: "Secondary Education", org: "Vibgyor International School, Hyderabad", status: "Completed", text: "CGPA 9.50 / 10 — Telangana State Board of Secondary Education." },
  ],

  /* 06 — Achievements (first one is also shown as a badge in the hero) */
  achievements: [
    { icon: "🏆", title: "National Finalist", event: "HackIndia National Hackathon", year: "2025",
      detail: "Reached the national finals of HackIndia, one of India's largest student hackathons." },
    { icon: "⚡", title: "Hackathon Participant", event: "Vynedam Talent Hunt 2K26", year: "Jul 2026",
      detail: "Built and pitched in a 36-hour national hackathon (4–5 July 2026) organised by Vynedam Group of Industries with Devnovate and HackWithIndia." },
  ],

  /* 06 — Coding profiles */
  codingProfiles: [
    { platform: "LeetCode",      handle: "manishreddy1767", color: "#ffa116", url: "https://leetcode.com/u/manishreddy1767/" },
    { platform: "CodeChef",      handle: "START247D",       color: "#c99a6b", url: "https://www.codechef.com/START247D" }, // TODO: this is a contest link — swap for codechef.com/users/<your-username>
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
    { issuer: "Thiranex", title: "Full Stack Development Internship", date: "Aug 2026",
      detail: "Verified certificate of achievement · ID THX-JUL1326-280.",
      link: "assets/certificates/thiranex-internship.pdf", linkLabel: "View" },
  ],

  /* 07 — About */
  about: [
    "I'm a Computer Science undergraduate in Hyderabad who got hooked on machine learning by a simple question: how do you make a model you can actually trust? That question drives most of what I build — from catching LLM hallucinations claim by claim to finding security flaws hidden in a program's graph structure.",
    "I like working across the stack: training models in PyTorch, then wrapping them in real interfaces with React and Node.js. I learn by finishing things — courses like Andrew Ng's Machine Learning Specialization, NPTEL's Java (Elite), and projects that go all the way to deployment. Right now I'm looking for an AI/ML internship where I can contribute to real-world systems.",
  ],
};
