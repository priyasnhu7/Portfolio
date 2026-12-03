// Centralized portfolio configuration.
// Replace any placeholder "#" URLs in `links` below with your exact links!

export const portfolioData = {
  personal: {
    name: "Priyanshu Singh",
    firstName: "Priyanshu",
    lastName: "Singh",
    initials: "PS",
    role: "Computer Science (Data Science) & Full-Stack Developer",
    tagline:
      "Building intelligent, data-driven applications — from IoT sensor pipelines and cloud backends to responsive React & Flutter interfaces.",
    statusBadge: "Seeking AI/ML & Data Science Internships",
    location: "Ghaziabad / Agra, India",
    email: "ashu7priyanshu21@gmail.com",
    phone: "(+91) 8755952128",
    summary:
      "Computer Science (Data Science) student (B.Tech CSE, expected 2027) with a strong foundation in Python, Data Structures, OOP, and DBMS, and hands-on experience building data-driven applications. Built an IoT air quality monitoring prototype that collects, stores, and displays sensor data using ESP8266, MQ-135, Node.js, Express.js, and Flutter, and authored a research paper on it. Seeking AI/ML or Data Science Intern roles to apply data and software skills to build intelligent, user-centric solutions.",
  },

  // 👇 UPDATE YOUR LINKS HERE
  links: {
    github: "https://github.com/priyasnhu7",
    linkedin: "https://www.linkedin.com/in/priyanshusinghk/",
    codolio: "https://codolio.com/profile/Ashu21",
    resume: "#", // Optional: link to Google Drive / PDF resume
  },

  stats: [
    { label: "Expected Grad", value: "2027", detail: "B.Tech CSE (Data Science)" },
    { label: "Internship", value: "RemoveQ", detail: "Frontend Developer Intern" },
    { label: "Publication", value: "1 Paper", detail: "IoT Air Quality System" },
    { label: "Core Focus", value: "AI/ML & Data", detail: "Full-Stack + IoT Pipelines" },
  ],

  skills: [
    {
      category: "Languages",
      accent: "cyan",
      items: ["Python", "JavaScript", "Dart", "HTML/CSS"],
    },
    {
      category: "Data & Databases",
      accent: "emerald",
      items: ["MySQL", "DBMS", "Sensor Data Collection (ESP8266, MQ-135)"],
    },
    {
      category: "Application Development",
      accent: "violet",
      items: ["Flutter", "React.js", "Node.js", "Express.js", "State Management"],
    },
    {
      category: "CS Fundamentals",
      accent: "amber",
      items: ["Data Structures", "Object-Oriented Programming (OOP)", "Operating Systems"],
    },
    {
      category: "Tools & Workflow",
      accent: "sky",
      items: ["Git", "GitHub", "Vite", "Render Cloud"],
    },
  ],

  projects: [
    {
      id: "air-quality",
      title: "Dynamic Air Quality Monitoring System",
      year: "2026",
      badge: "IoT + Mobile + Research Paper",
      highlight: "Real-time telemetry synced every 5s",
      description:
        "An end-to-end IoT air quality monitoring prototype that collects live environmental sensor readings, persists them in the cloud, and streams real-time metrics to a cross-platform mobile app.",
      bullets: [
        "Developed an IoT-based air quality monitoring prototype using an ESP8266 microcontroller and MQ-135 sensor to collect and display air-quality readings.",
        "Implemented a simulated backend that updates air-quality metrics every 10 seconds, with a Flutter application that fetches the latest readings every 5 seconds.",
        "Built a Node.js and Express.js backend deployed on Render Cloud for live storage of air-quality data, synchronized with the mobile application.",
      ],
      techStack: [
        "IoT",
        "ESP8266",
        "MQ-135",
        "Node.js",
        "Express.js",
        "Render Cloud",
        "Flutter",
        "Dart",
      ],
      links: {
        live: "#", // Add live demo or paper link if available
        github: "https://github.com/priyasnhu7/Dynamic-Air-quality-monitoring-APP",
      },
      metrics: [
        { label: "Backend Sync", value: "10s" },
        { label: "App Polling", value: "5s" },
        { label: "Cloud Host", value: "Render" },
      ],
    },
    {
      id: "the-bulletin",
      title: "The Bulletin — News Curation Platform",
      year: "2025",
      badge: "Full-Stack Web App",
      highlight: "8 Categories + Auto API-Key Rotation",
      description:
        "A responsive news curation platform delivering top stories across 8 global categories with real-time search, multi-dimensional filtering, and a resilient rate-limit-proof backend.",
      bullets: [
        "Built a responsive news platform with React 19 and Vite delivering top stories across 8 categories (Technology, Business, World, Sports, Science, Health, Politics, Entertainment), with real-time search and category, country, and language filters.",
        "Developed a Node.js and Express.js backend integrating the NewsData.io API with automatic API-key rotation and a fallback dataset, keeping the app functional when rate-limited.",
      ],
      techStack: [
        "React 19",
        "Vite",
        "Node.js",
        "Express.js",
        "NewsData.io API",
        "CSS",
      ],
      links: {
        live: "https://the-bulletin-live.web.app/",
        github: "https://github.com/priyasnhu7/Bulletin-main",
      },
      metrics: [
        { label: "Categories", value: "8+" },
        { label: "Resilience", value: "Key Rotation" },
        { label: "Frontend", value: "React 19" },
      ],
    },
  ],

  experience: [
    {
      role: "Frontend Developer Intern",
      company: "RemoveQ Technology Pvt. Ltd.",
      period: "June 2025 – September 2025",
      type: "Internship",
      bullets: [
        "Implemented new features on existing pages, directly improving user experience and usability.",
        "Developed reusable UI components and responsive layouts that render consistently across desktop, tablet, and mobile devices.",
        "Debugged and fixed UI defects and cross-browser inconsistencies in existing webpages, improving usability and visual consistency.",
      ],
    },
    {
      role: "Member",
      company: "Computer Society of India (CSI-AKGEC)",
      period: "2024 – Present",
      type: "Technical Society",
      bullets: [
        "Participated in technical workshops, coding events, and seminars, strengthening problem-solving, teamwork, and software development skills.",
      ],
    },
  ],

  education: [
    {
      degree: "Bachelor of Technology — Computer Science and Engineering (Data Science)",
      institution: "Ajay Kumar Garg Engineering College (AKTU), Ghaziabad",
      period: "Oct 2023 – Jun 2027",
      badge: "Pursuing",
    },
    {
      degree: "Senior Secondary Education",
      institution: "Kendriya Vidyalaya, Agra",
      period: "May 2020 – Mar 2021",
      badge: "Completed",
    },
  ],

  achievements: [
    {
      title: "Research Paper — Dynamic Air Quality Monitoring System",
      subtitle: "Authored Publication",
      description:
        "Authored a research paper on the design and implementation of an IoT-based air quality monitoring prototype using ESP8266, MQ-135, Node.js, Express.js, and Flutter.",
      icon: "FileText",
    },
    {
      title: "Member — Render 2.0",
      subtitle: "CSI-AKGEC Competitive Event",
      description:
        "Contributed as a member of a 15-member cross-functional team in a competitive technical event hosted by CSI-AKGEC with approximately 80 student participants.",
      icon: "Users",
    },
    {
      title: "Top Performer — NxtWave CCBP Program",
      subtitle: "Certified Web Developer",
      description:
        "Recognized as a top-performing candidate; earned multiple web development certifications by building and deploying mini-projects.",
      icon: "Award",
    },
  ],
};
