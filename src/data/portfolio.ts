/**
 * All editable portfolio content lives here.
 * Update this file to change the site — no component logic needs touching.
 */

export const profile = {
  name: "Ragunthan P R",
  shortName: "Ragunthan",
  role: "Computer Science Student",
  tagline: "Building secure, scalable, and maintainable web & mobile applications.",
  email: "ragunthan7@gmail.com",
  phone: "8122742004",
  location: "Pollachi, India",
  resumeUrl: "/resume.pdf",
  tags: [
    "Computer Science Student",
    "React JS",
    "Flutter",
    "Node.js",
    "Express.js",
    "Java",
    "Python",
    "MySQL",
    "MongoDB",
    "Jenkins CI/CD",
  ],
};

export const about = {
  statement:
    "Detail-oriented Computer Science undergraduate focused on building secure, scalable, and maintainable web and mobile applications.",
  paragraphs: [
    "I am a B.E. Computer Science student at P.A. College of Engineering and Technology (Sept 2023 – May 2027) with hands-on experience in full-stack web and mobile application development using JavaScript, React JS, Flutter, Node.js, Express.js, and relational databases.",
    "I emphasize clean code, efficient logic, and adherence to software engineering best practices. My technical toolkit extends across Git-based workflows, project-driven development, and implementing Jenkins CI/CD pipelines to streamline delivery.",
    "A Grand Finalist in Smart India Hackathon (SIH) 2025 and 3rd Prize winner at Project Expo 2024, I am committed to delivering high-quality, robust digital solutions for real-world impact.",
  ],
  interests: [
    "Full-Stack Web Development",
    "Mobile App Development",
    "React JS & Node.js",
    "Flutter & Dart",
    "Cloud & CI/CD (Jenkins, AWS)",
    "Database Optimization (SQL, MongoDB)",
    "Networking & Web Security",
  ],
  stats: [
    { label: "Degree", value: "B.E. CSE" },
    { label: "GPA", value: "7.5 / 10" },
    { label: "Graduation", value: "May 2027" },
    { label: "SIH 2025", value: "Finalist" },
  ],
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  demo: string;
};

export const projects: Project[] = [
  {
    title: "Smart Local Transport Navigation System with Multilingual AI Assistant",
    description:
      "Full-stack smart transport platform featuring real-time route tracking, nearby location discovery, an AI voice-enabled chatbot in regional languages, and QR-based digital ticketing.",
    tech: ["Flutter", "Node.js", "Express.js", "MySQL", "MongoDB", "AI Chatbot"],
    image: "/images/project-triptechies.jpg",
    github: "https://github.com/ragunthan-source/smart-transport-navigation",
    demo: "#",
  },
  {
    title: "Emergency Call App (Updated Version)",
    description:
      "Emergency response mobile application featuring one-touch emergency alerts for instant distress dispatch. Won 3rd Prize in Project Expo 2024 for technical execution and community impact.",
    tech: ["Flutter", "Dart", "Android"],
    image: "/images/project-placeholder.jpg",
    github: "https://github.com/ragunthan-source/emergency-call-app",
    demo: "#",
  },
  {
    title: "TimeQuake — Microservices Time-Travel Debugger",
    description:
      "A causal-graph based time-travel debugger and root-cause analysis engine for cloud microservices featuring OpenTelemetry span tracing, anomaly scoring, and interactive replay UI.",
    tech: ["Python", "Flask", "OpenTelemetry", "SQLite", "JavaScript"],
    image: "/images/project-timequake.png",
    github: "https://github.com/ragunthan-source/timequake",
    demo: "#",
  },
];

export const skillGroups = [
  {
    category: "Frontend",
    skills: [
      { name: "React JS", level: 85 },
      { name: "JavaScript", level: 85 },
      { name: "HTML5 / CSS3", level: 90 },
      { name: "Tailwind CSS", level: 85 },
      { name: "Flutter", level: 80 },
      { name: "Dart", level: 80 },
    ],
  },
  {
    category: "Web & Backend",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 80 },
      { name: "REST API", level: 85 },
      { name: "Java", level: 80 },
      { name: "Spring Boot", level: 70 },
      { name: "Python", level: 75 },
      { name: "C", level: 70 },
      { name: "PHP", level: 65 },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "PostgreSQL", level: 75 },
      { name: "MongoDB", level: 75 },
      { name: "Oracle", level: 70 },
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Jenkins CI/CD", level: 75 },
      { name: "AWS", level: 70 },
      { name: "Postman", level: 85 },
      { name: "Linux (Ubuntu/Kali)", level: 80 },
      { name: "VS Code", level: 90 },
    ],
  },
  {
    category: "Security & Networking",
    skills: [
      { name: "Networking Fundamentals", level: 80 },
      { name: "Web Security (Auth, CSRF)", level: 80 },
      { name: "JWT", level: 80 },
    ],
  },
];

export const articles = [
  {
    category: "Achievements",
    title: "Smart India Hackathon (SIH) 2025 Grand Finale",
    description:
      "Selected as a National Grand Finalist for designing innovative software solutions under national problem statements.",
    date: "2025-12-01",
    readingTime: "National Finalist",
    url: "#",
  },
  {
    category: "Awards",
    title: "Project Expo 2024 — 3rd Prize Winner",
    description:
      "Recognized for technical execution and community impact with the Emergency Call mobile response application.",
    date: "2024-03-15",
    readingTime: "3rd Prize Winner",
    url: "#",
  },
  {
    category: "Certifications",
    title: "Networking Essentials & Web Security",
    description:
      "Core networking principles covering TCP/IP, HTTP/HTTPS, DNS, and web security fundamentals.",
    date: "2024-10-10",
    readingTime: "Certified",
    url: "#",
  },
  {
    category: "Certifications",
    title: "SQL & Relational Database Mastery",
    description:
      "Deep dive into schema design, complex joins, indexing, CRUD operations, and query performance optimization.",
    date: "2024-08-20",
    readingTime: "Certified",
    url: "#",
  },
];

export const codingProfiles = [
  {
    name: "GitHub",
    description: "Open-source projects, repositories, and CI/CD development.",
    url: "https://github.com/ragunthan-source",
    handle: "@ragunthan-source",
  },
  {
    name: "LeetCode",
    description: "Problem solving, data structures, and algorithm practice.",
    url: "https://leetcode.com/u/Ragunthan/",
    handle: "@Ragunthan",
  },
];

export const socialLinks = [
  { name: "LinkedIn", url: "https://linkedin.com/in/ragunthan-pr" },
  { name: "GitHub", url: "https://github.com/ragunthan-source" },
] as const;

export const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Achievements", id: "articles" },
  { label: "Profiles", id: "profiles" },
  { label: "Contact", id: "contact" },
];
