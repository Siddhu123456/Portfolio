export const ROLES = ["Full-Stack Engineer", "Agentic AI Builder", "Problem Solver"];

export const PILLARS = [
  {
    domain: "java",
    icon: "☕",
    title: "Java Full-Stack",
    sub: "Spring Boot · JWT · PostgreSQL",
    tags: ["Spring Boot", "JWT", "PostgreSQL", "JPA/Hibernate"],
    link: "https://github.com/Siddhu123456/HMS",
    linkLabel: "HMS →",
    badge: "code",
  },
  {
    domain: "python",
    icon: "🐍",
    title: "Python Full-Stack",
    sub: "FastAPI · async · React",
    tags: ["FastAPI", "async/await", "PostgreSQL", "React"],
    link: "https://github.com/Siddhu123456",
    linkLabel: "RideConnect →",
    badge: "code",
  },
  {
    domain: "ai",
    icon: "🤖",
    title: "GenAI / Agentic AI",
    sub: "LangGraph · RAG · multi-agent",
    tags: ["LangGraph", "LangChain", "RAG", "tool-calling"],
    link: "https://github.com/Siddhu123456",
    linkLabel: "Research Agent →",
    badge: "code",
  },
  {
    domain: "frontend",
    icon: "🎨",
    title: "Frontend Engineering",
    sub: "HTML/CSS/JS · React · responsive",
    tags: ["HTML/CSS", "JavaScript", "React", "Responsive"],
    link: "#domains-gallery",
    linkLabel: "5 live demos ↓",
    badge: "live",
  },
];

export const GALLERY = [
  { icon: "🏠", name: "Responsive Homepage", url: "https://practice-responsive-html-homepage.vercel.app/" },
  { icon: "🌍", name: "Earthquake Visualizer", url: "https://earthquake-visualizer-zeta.vercel.app/" },
  { icon: "📈", name: "Investment Calculator", url: "https://investment-calculator-pi-virid.vercel.app/" },
  { icon: "⭕", name: "Tic-Tac-Toe", url: "https://tic-tac-toe-phi-jade.vercel.app/" },
  { icon: "🍦", name: "Ice Cream Parlour", url: "https://icecream-parlour-fontend.vercel.app/" },
];

export const PROJECTS = [
  {
    diagram: "Rider App → FastAPI (async)\n↳ PostgreSQL (geospatial)\n↳ Nearest-driver lookup\n↳ React dashboards (driver/rider)",
    title: "RideConnect — Ridesharing Platform",
    role: "FastAPI · Python · PostgreSQL · React.js",
    bullets: [
      "Real-time ride matching, dynamic fare calculation, live driver-rider tracking.",
      "Async REST APIs handling concurrent ride requests via Python async/await.",
      "Normalized PostgreSQL schema with geospatial nearest-driver queries.",
      "Role-specific React dashboards with live status updates.",
    ],
    link: "https://github.com/Siddhu123456",
  },
  {
    diagram: "Supervisor\n├─ Query Decomposition\n├─ Retrieval Agent\n├─ Analysis Agent\n└─ Report Generation",
    title: "Intelligent Research Agent",
    role: "LangChain · LangGraph · Python · FastAPI",
    bullets: [
      "Stateful multi-agent system with branching reasoning workflows for document analysis.",
      "LangChain tool-calling orchestrating agent-to-agent communication.",
      "Section-wise report refinement with versioning, Streamlit frontend, PDF export via ReportLab.",
      "Token-level streaming via FastAPI for responsive long-running task UX.",
    ],
    link: "https://github.com/Siddhu123456",
  },
  {
    diagram: "Household → Collector\n↳ Recycler ↳ Municipal body\n↳ Spring Boot + JWT\n↳ PostgreSQL (JPA/Hibernate)",
    title: "Plastic Waste Management System",
    role: "Java · Spring Boot · PostgreSQL · React.js",
    bullets: [
      "Multi-stakeholder platform connecting households, collectors, recyclers, municipal bodies.",
      "Secured REST APIs with Spring Boot + JWT authentication.",
      "Relational data persisted via JPA/Hibernate on PostgreSQL.",
    ],
    link: "https://github.com/Siddhu123456/Plastic-Waste-Management",
  },
];

export const SKILL_GROUPS = [
  { title: "Languages", skills: [["Java", "java"], ["Python", "python"], ["JavaScript", "frontend"]] },
  { title: "Backend", skills: [["Spring Boot", "java"], ["FastAPI", "python"], ["Spring Security", "java"], ["JWT", "java"], ["Async I/O", "python"]] },
  { title: "Frontend", skills: [["React.js", "frontend"], ["Redux", "frontend"], ["HTML/CSS", "frontend"], ["Responsive Design", "frontend"]] },
  { title: "AI / Agentic", skills: [["LangChain", "ai"], ["LangGraph", "ai"], ["RAG", "ai"], ["Multi-agent systems", "ai"]] },
  { title: "Data", skills: [["PostgreSQL", "java"], ["MongoDB", "python"], ["MySQL", "java"], ["Schema Design", "java"]] },
  { title: "Cloud / Infra", skills: [["Railway", "python"], ["REST Deployment", "python"], ["MCP Servers", "ai"]] },
];

export const EXPERIENCE = [
  {
    date: "SEP 2025 — PRESENT",
    title: "Software Development Intern — Techvedika Software Pvt. Ltd.",
    desc: "Async FastAPI services, multi-agent AI with LangChain/LangGraph, PostgreSQL/MongoDB schema design, React.js + Redux frontend components.",
    domains: ["python", "ai", "frontend"],
  },
  {
    date: "MAR 2025 — AUG 2025",
    title: "Frontend & Backend Intern — MAANG Technologies (Remote)",
    desc: "Shipped production features on IdeaHub using React, Redux, Spring Boot. RESTful APIs for voting/submission flows. Spring Security + JWT RBAC. Query optimization across MySQL/MongoDB.",
    domains: ["java", "frontend"],
  },
];

export const STATS = [
  { count: 15, label: "Months hands-on experience" },
  { count: 2, label: "Internships completed" },
  { count: 4, label: "Engineering domains" },
];

export const NAV_ITEMS = ["about", "domains", "projects", "skills", "experience", "contact"];
