export const projects = [
  {
    title: "Smart Space Tech",
    date: "Jan 2026 – Apr 2026",
    tags: ["Python", "Kotlin", "Google Cloud", "Firebase"],
    description:
      "A distributed sensor pipeline: Python backend scripts read live I2C sensor data and write structured payloads to Firestore via a Google Cloud service account, while a Kotlin Android client subscribes with real-time listeners, achieving 2 to 5 second end-to-end latency across the pipeline.",
    github: "https://github.com/jacobokyere4517/SmartSpaceDevice",
  },
  {
    title: "LogosArchive",
    date: "Feb 2026 – May 2026",
    tags: ["Node.js/Express", "Firebase Firestore", "React", "RBAC"],
    description:
      "A production full-stack platform with a Node.js/Express REST API backend and Firebase Firestore as the data layer. Implemented two-tier role-based access control at both the middleware and security-rules layers, and closed a privilege escalation vulnerability affecting both surfaces.",
    github: "https://github.com/JonathanAkabuike0573/LogosArchives",
    live: "https://logosarchive.online/",
  },
  {
    title: "Muna Collection",
    date: "2026",
    tags: ["React 19", "Vite", "Firebase Hosting"],
    description:
      "A full-stack e-commerce platform live in production, using Firestore real-time listeners to push product and inventory updates to every connected client instantly. Includes a fully custom admin panel with a live dashboard and a 6-stage order pipeline.",
    github: "https://github.com/JonathanAkabuike0573/muna-collection",
    live: "https://munacollection.web.app",
  },
  {
    title: "ESki",
    date: "Real-Time Systems course · Solo",
    tags: ["C++", "FreeRTOS", "Embedded (RP2040)"],
    description:
      "A FreeRTOS electric scooter simulator running on a custom RP2040-based board, with ten concurrent tasks coordinated through mutexes, counting semaphores, and single-item overwrite mailboxes, plus an ISR-driven autopilot save/replay feature.",
    github: "https://github.com/JonathanAkabuike0573/ESki",
    image: "https://raw.githubusercontent.com/JonathanAkabuike0573/ESki/main/eski-board.png",
  },
  {
    title: "LIFE Environmental Solutions",
    date: "Sep 2025 – Dec 2025",
    tags: ["Java", "Android SDK", "MVVM", "Espresso/JUnit"],
    description:
      "A 10+ fragment Java Android client with MVVM architecture, binding Firebase Realtime Database listeners to UI state for live dashboard updates. Backed by a full Espresso and JUnit regression suite that caught defects at every sprint milestone before Play Store release.",
    github: "https://github.com/JonathanAkabuike0573/LIFE_EnvironmentalSolutions",
  },
];

export const skillGroups = [
  {
    label: "Languages",
    skills: ["Java", "Kotlin", "Python", "JavaScript/TypeScript", "SQL", "C/C++"],
  },
  {
    label: "Distributed & Cloud",
    skills: ["Firebase Firestore", "Event-Driven Architecture", "Google Cloud", "REST APIs"],
  },
  {
    label: "Frontend & Mobile",
    skills: ["React", "Android SDK", "Node.js/Express"],
  },
  {
    label: "Testing & Delivery",
    skills: ["Espresso", "JUnit", "Agile/Scrum", "Git/GitHub"],
  },
];

export const stats = [
  { value: 5, suffix: "", label: "Shipped Projects" },
  { value: 4, suffix: "", label: "Languages" },
  { value: 2026, suffix: "", label: "Grad Year" },
];

export const contact = {
  email: "Jonathanoluchi000@gmail.com",
  linkedin: "https://linkedin.com/in/jonathan-akabuike-591a7b2a4",
  github: "https://github.com/JonathanAkabuike0573",
};
