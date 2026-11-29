export const colors = {
  dark: {
    bg: "#0B0B0C",
    bgAlt: "#101012",
    card: "#161618",
    cardBorder: "#26262A",
    accent: "#D4A94A",
    accent2: "#E8C97A",
    accentLight: "#E3C179",
    accentText: "#F5E6C4",
    accentDark: "#3A2F16",
    text: "#F2F1EE",
    textDim: "#A8A7A3",
    textMuted: "#6E6D69",
  },
  light: {
    bg: "#F7F5F0",
    bgAlt: "#FFFFFF",
    card: "#FFFFFF",
    cardBorder: "#E6E1D6",
    accent: "#B8863A",
    accent2: "#D6A85C",
    accentLight: "#C99A46",
    accentText: "#7A5A22",
    accentDark: "#F3E8CF",
    text: "#1C1B18",
    textDim: "#5B564C",
    textMuted: "#8A8478",
  },
};

export const theme = {
  sde: {
    label: "SDE",
    tagline: "I build systems that don't break at 3 AM.",
    about:
      "Third-year BCA student at BIT Mesra, Ranchi, focused on backend systems and shipping full-stack products end to end â€” REST APIs, auth, RBAC, and cloud deployment. I've built and deployed three production apps (ResumeIQ, MediBook, CampusCare+) solo, debugging everything from race conditions in live interview rooms to double-booking bugs in appointment systems. Currently deep in DSA and system design prep for placements, with a 160-day GFG streak and a 1st-place hackathon win under my belt.",
  },
  ml: {
    label: "AI/ML",
    tagline: "I build tools that actually use AI, not just talk about it.",
    about:
      "Second-year BCA student at BIT Mesra, Ranchi, with hands-on AI experience from an Infosys internship building CodeGenie, and from integrating Gemini and Groq into production apps. My focus is applied AI that ships and holds up under real use â€” resume-to-JD scoring, skill-gap analysis, and a career-assistant chatbot grounded in a user's actual resume and job activity, not just a wrapper around a prompt.",
  },
};

export const profile = {
  name: "Anuj Upadhayay",
  initials: "AU",
  photo: "/profile.jpeg",
  location: "Ranchi, Jharkhand, India",
  mapQuery: "Ranchi, Jharkhand",
  email: "anujupadhayay0306@gmail.com",
  phone: "+91 9142748106",
  github: "https://github.com/AnujUpadhayay07",
  linkedin: "https://www.linkedin.com/in/anuj-upadhayay-832695312/",
  leetcode: "https://leetcode.com/u/AnujUpadhayay07/",
  resume:
    "https://drive.google.com/file/d/1ZcELt_WaErBdT8ZROcsboaOg2F1PJFAy/view?usp=sharing",
};

export const interests = [
  {
    title: "Web development",
    icon: "FaCode",
    desc: "Built and deployed full-stack applications using React, Node.js, Flask, and MongoDB for academic and personal projects.",
    tags: ["React", "Node.js", "Flask", "MongoDB"],
  },
  {
    title: "AI / Backend",
    icon: "FaRobot",
    desc: "Working with AI/LLM integrations, REST APIs, backend systems, authentication, and cloud deployment.",
    tags: ["Gemini", "Groq", "REST APIs", "JWT"],
  },
];

export const education = [
  {
    school: "Birla Institute of Technology, Mesra",
    url: "https://bitmesra.ac.in/",
    degree: "Bachelor of Computer Applications (BCA)",
    period: "2024 â€” 2027",
    detail: "CGPA: 7.37 Â· Ranchi, India",
  },
];

export const experience = [
  {
    org: "Infosys SpringBoard",
    role: "Artificial Intelligence Intern",
    period: "Oct 2025 â€” Dec 2025",
    bullets: [
      "Developed CodeGenie, an AI-powered code generator with a Streamlit-based chat interface for real-world usage.",
      "Enabled automated Python code generation using Gemini AI, converting natural language prompts into executable code.",
      "Implemented end-to-end processing: chat flow, OCR text extraction (PDF/Image), AI response handling, and secure local file processing.",
    ],
  },
];

const projectsBase = [
  {
    key: "resumeiq",
    name: "ResumeIQ",
    icon: "SiGooglegemini",
    url: "https://github.com/AnujUpadhayay07/ResumeIQ-AI-Powered-Resume-Optimizer-Job-Match-Assistant",
    sde: {
      category: "Full-Stack Â· AI Career Platform",
      desc:
        "A full-stack AI career platform that goes beyond a resume checker: it scores resumes against real job descriptions, tracks applications through a Saved â†’ Applied â†’ Interviewing â†’ Offer pipeline, and runs an AI mock-interview module with performance feedback. Built with a decoupled React + Flask architecture, Firebase auth, and a six-card glass-morphism UI with dark/light theming and scroll-triggered animations. Deployed on Netlify (frontend) with a Render-hosted Flask backend.",
      tags: ["React", "Flask", "MongoDB", "Firebase"],
      highlights: [
        "Job tracker pipeline with 4 application stages + follow-up reminders",
        "AI mock-interview module with structured performance reports",
        "Netlify + Render deployment with CI, SPA redirects, and OAuth debugging",
      ],
    },
    ml: {
      category: "AI Integration Â· NLP",
      desc:
        "The AI core of ResumeIQ: Gemini performs section-by-section resumeâ€“JD analysis, generating a match score and a concrete skill-gap breakdown rather than a generic summary. A Groq-powered Career Assistant chatbot sits on top, grounded in the user's actual resume and job-tracker activity so its advice is specific, not templated.",
      tags: ["Gemini", "Groq", "NLP", "Embeddings"],
      highlights: [
        "Section-by-section resumeâ€“JD match scoring via Gemini",
        "Groq-powered chatbot grounded in the user's own resume + activity",
        "Skill-gap detection feeding directly into the job-tracker recommendations",
      ],
    },
  },
  {
    key: "medibook",
    name: "MediBook",
    icon: "FaStethoscope",
    url: "https://github.com/AnujUpadhayay07/Medibook_Appointment-_System",
    sde: {
      category: "Full-Stack Â· Healthcare",
      desc:
        "A doctorâ€“patient appointment platform built to survive real-world edge cases, not just the happy path. Ships with a clinical-availability manager, role-based dashboards for Admin/Doctor/Patient, and a patient dashboard wired to live backend data with optimistic UI and loading skeletons. Fixed a MongoDB unique compound-index race condition that was allowing double-booked slots, and a timezone bug where appointment dates silently shifted by a day.",
      tags: ["React", "Node.js", "MongoDB Atlas", "JWT"],
      highlights: [
        "RBAC across Admin, Doctor, Patient roles with an isApproved admin-seed flow",
        "MongoDB compound-index fix eliminating double-booking race conditions",
        "Timezone-safe date parsing after tracking down a silent off-by-one-day bug",
      ],
    },
    ml: null,
  },
  {
    key: "campuscare",
    name: "CampusCare+",
    icon: "FaClipboardList",
    url: "https://github.com/AnujUpadhayay07/CampusCare-",
    sde: {
      category: "Full-Stack Â· MERN",
      desc:
        "A centralized grievance-tracking system for colleges â€” built so students, faculty, and admins each see only what their role should. Covers the full complaint lifecycle: creation, assignment, status tracking, and resolution, with role-based access control enforced at the API layer.",
      tags: ["React", "Node.js", "MongoDB"],
      highlights: [
        "End-to-end complaint lifecycle: create â†’ assign â†’ track â†’ resolve",
        "Role-based access control for students, faculty, and administrators",
      ],
    },
    ml: null,
  },
  {
    key: "forestwatch",
    name: "ForestWatch",
    icon: "FaFire",
    sde: null,
    ml: {
      category: "Machine Learning · Predictive Analytics",
      desc: "ForestWatch is a machine learning application that uses historical weather and fire data to predict forest fire occurrences. It includes data preprocessing, feature engineering and an interactive prediction interface.",
      tags: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Streamlit"
      ],
      url: "https://github.com/AnujUpadhayay07/Anuj-s-Portfolio",
      highlights: [
        "Historical weather and fire dataset analysis",
        "Weather-based feature engineering",
        "Interactive forest fire prediction interface"
      ],
    },
  },
];

export function getProjects(mode) {
  return projectsBase.map((p) => ({ ...p, ...p[mode] })).filter((p) => p.desc);
}

export const skills = {
  sde: [
    { name: "Backend (Node.js, Express, Flask)", pct: 85, icon: "FaServer" },
    { name: "Full-stack (React, MongoDB, REST APIs)", pct: 85, icon: "FaReact" },
    { name: "Auth & RBAC (JWT, Firebase)", pct: 80, icon: "FaLock" },
  ],
  ml: [
    { name: "LLM integration (Gemini, Groq)", pct: 75, icon: "SiGooglegemini" },
    { name: "AI/ML fundamentals", pct: 70, icon: "FaBrain" },
    { name: "Python data stack", pct: 70, icon: "FaPython" },
  ],
};

export const otherSkills = [
  { name: "Python", icon: "FaPython" },
  { name: "Java", icon: "FaJava" },
  { name: "JavaScript", icon: "FaJs" },
  { name: "SQL", icon: "FaDatabase" },
  { name: "MongoDB", icon: "SiMongodb" },
  { name: "MySQL", icon: "SiMysql" },
  { name: "Git", icon: "FaGitAlt" },
  { name: "GitHub", icon: "FaGithub" },
  { name: "Postman", icon: "SiPostman" },
  { name: "Vercel", icon: "SiVercel" },
  { name: "Render", icon: "SiRender" },
  { name: "Azure", icon: "SiMicrosoftazure" },
];

export const certifications = [
  {
    name: "Cybersecurity Analyst Virtual Job Simulation",
    issuer: "Tata Group (Forage)",
    date: "2025",
    desc: "Simulated a day-in-the-life cybersecurity analyst role â€” threat identification, security controls, and incident write-ups based on Tata's internal frameworks.",
    icon: "FaShieldAlt",
  },
  {
    name: "Oracle Cloud Infrastructure â€” Certified AI Foundations Associate",
    issuer: "Oracle",
    date: "2025",
    desc: "Validated foundational knowledge of AI/ML concepts and OCI's AI services, including generative AI and model deployment basics.",
    icon: "SiOracle",
  },
  {
    name: "Advent of Cyber 2025",
    issuer: "TryHackMe",
    date: "2025",
    desc: "Completed a 25-day hands-on cybersecurity challenge series covering OSINT, web exploitation, and blue-team fundamentals.",
    icon: "FaLaptopCode",
  },
];

export const achievements = [
  {
    label: "Genesis Codefest â€” 1st Place",
    desc: "Won as Team Leader at a college-level hackathon, leading the team from problem statement to a working demo.",
    icon: "FaTrophy",
  },
  {
    label: "Google Cloud Arcade â€” Champion Tier",
    desc: "Completed the full Arcade track, demonstrating hands-on GCP and cloud problem-solving skills.",
    icon: "FaMedal",
  },
  {
    label: "160-Day GFG Coding Streak",
    desc: "Consistent daily DSA practice on GeeksforGeeks â€” arrays, trees, graphs, and dynamic programming.",
    icon: "FaFire",
  },
];

export const socials = [
  { label: "GitHub", url: profile.github, icon: "FaGithub" },
  { label: "LinkedIn", url: profile.linkedin, icon: "FaLinkedin" },
  { label: "LeetCode", url: profile.leetcode, icon: "SiLeetcode" },
];

