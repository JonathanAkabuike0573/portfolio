export const projects = [
  {
    title: "Smart Space Tech",
    date: "Jan 2026 – Apr 2026",
    tags: ["Python", "Kotlin", "Java", "Google Cloud", "Firebase"],
    description: [
      "A distributed sensor pipeline built with a small team: Python backend scripts read live I2C sensor data and write structured payloads to Firestore via a Google Cloud service account, while a Kotlin and Java Android client subscribes with real-time listeners, achieving 2 to 5 second end-to-end latency across the pipeline.",
      "The Android client is primarily Kotlin, with Java in the legacy data layer, following an MVVM and Repository pattern on top of Firebase Authentication and Firestore to turn each sensor write into a live update on the client's monitoring dashboard.",
    ],
    github: "https://github.com/jacobokyere4517/SmartSpaceDevice",
    githubPrivate: true,
    linkedin: "https://www.linkedin.com/posts/jonathan-akabuike-591a7b2a4_iot-embeddedsystems-mobiledevelopment-ugcPost-7454994429314084864-qNJ5/",
    video: "https://www.youtube.com/watch?v=yiFq8SxyICw",
  },
  {
    title: "LogosArchive",
    date: "Feb 2026 – May 2026",
    tags: ["Node.js/Express", "MySQL", "JWT & OAuth", "RBAC"],
    description: [
      "A production church photo-archive platform: a Node.js/Express REST API backed by MySQL serves a vanilla JavaScript frontend, with JWT sessions, bcrypt-hashed passwords, and Google OAuth account linking handling authentication.",
      "Enforces a three-tier role system (member, admin, owner) at the middleware layer, closed a privilege-escalation gap in the original role-check logic, and stores event photos and videos via Cloudinary and S3, having migrated the app off an early JSON-file prototype onto its current MySQL schema.",
    ],
    github: "https://github.com/JonathanAkabuike0573/LogosArchives",
    githubPrivate: true,
    live: "https://logosarchive.online/",
  },
  {
    title: "Muna Collection",
    date: "2026",
    tags: ["React 19", "Vite", "Firebase Hosting"],
    description: [
      "A full-stack e-commerce platform live in production, built with React 19, Vite, and Firebase. Firestore real-time listeners push product and inventory updates to every connected client instantly, reflected live through a dedicated stock-availability badge on each product.",
      "Customer flows cover browsing, cart, checkout, and order confirmation, while a separate admin panel, with its own authentication context, manages products, users, and a 6-stage order pipeline through a live dashboard.",
    ],
    github: "https://github.com/JonathanAkabuike0573/muna-collection",
    githubPrivate: true,
    live: "https://munacollection.web.app",
  },
  {
    title: "ESki",
    date: "Sep 2025 – Dec 2025",
    tags: ["C++", "FreeRTOS", "Embedded (RP2040)"],
    description: [
      "Built solo over a dedicated project semester for a Real-Time Systems course: a FreeRTOS electric scooter simulator running on a custom RP2040-based board, coordinating ten concurrent tasks: joystick input, servo-based steering, dual-direction PWM throttle, a counting-semaphore-modeled battery charge, hazard lights, NeoPixel turn signals, an SSD1315 OLED display, and a piezo buzzer.",
      "An ISR-driven autopilot feature records up to 1000 joystick samples into a queue and replays them through the same input mailbox the live joystick feeds, reproducing an exact driving sequence without touching the controls. Tasks communicate through mutex-protected overwrite mailboxes, counting semaphores, and critical sections rather than shared flags or polling.",
    ],
    github: "https://github.com/JonathanAkabuike0573/ESki",
    image: "https://raw.githubusercontent.com/JonathanAkabuike0573/ESki/main/eski-board.png",
  },
  {
    title: "ApplianceController",
    date: "Nov 2026",
    tags: ["C++", "ATmega328P", "Arduino Uno", "State Machine"],
    description: [
      "A C++ microwave controller for an ATmega328P (Arduino Uno) training board, built around a five-state machine (idle, ready, running, paused, complete). Joystick ADC input sets the cook time and motor PWM, debounced switches handle start, pause and cancel, and a buzzer and I2C 14-segment display give feedback.",
      "Timing runs on nonblocking, millis()-based scheduling so inputs keep being read during a countdown. A door-open interlock shuts the motor down immediately and requires an explicit restart, and the start, pause, cancel and countdown transitions were checked on hardware. Declarations and implementation are split into .h and .cpp files.",
    ],
    github: "https://github.com/JonathanAkabuike0573/ApplianceController",
  },
  {
    title: "LIFE Environmental Solutions",
    date: "Sep 2025 – Dec 2025",
    tags: ["Java", "Android SDK", "MVVM", "Espresso/JUnit"],
    description: [
      "A 10+ fragment Java Android client with MVVM architecture, binding Firebase Realtime Database listeners to UI state for live dashboard updates.",
      "Backed by a full Espresso and JUnit regression suite that caught defects at every sprint milestone before Play Store release.",
    ],
    github: "https://github.com/JonathanAkabuike0573/LIFE_EnvironmentalSolutions",
  },
  {
    title: "AI Pose Detection",
    date: "Mar 2025 – Apr 2025",
    tags: ["Python", "OpenCV", "Coral Edge TPU", "Raspberry Pi"],
    description: [
      "A real-time pose-detection and workout-tracking system built with a team for a Smart Embedded Systems course: a webcam feeds live video into a MoveNet pose-estimation model running on a Coral Edge TPU accelerator attached to a Raspberry Pi, tracking 17 body keypoints to count exercise reps as they happen.",
      "The Edge TPU offloads inference from the Pi's CPU, boosting both FPS and tracking accuracy. The project grew into a voice-controlled build with squat and bicep-curl modes and output on a Raspberry Pi Sense HAT's LED matrix, removing the need for a keyboard or monitor entirely.",
    ],
    github: "https://github.com/JonathanAkabuike0573/ai-pose-detection",
    video: "https://youtube.com/shorts/6QakjgiSpf8",
    image: "https://raw.githubusercontent.com/JonathanAkabuike0573/ai-pose-detection/main/assets/screenshot.png",
  },
];

export const skillGroups = [
  {
    label: "Languages",
    skills: [
      "Java",
      "Kotlin",
      "Python",
      "JavaScript/TypeScript",
      "SQL",
      "C/C++",
      "Dart",
      "HTML/CSS",
    ],
  },
  {
    label: "Distributed & Cloud",
    skills: ["Firebase Firestore", "Event-Driven Architecture", "Google Cloud", "REST APIs"],
  },
  {
    label: "Frontend & Mobile",
    skills: ["React", "Android SDK", "Node.js/Express", "Flutter"],
  },
  {
    label: "Embedded & Hardware",
    skills: ["VHDL", "Ladder Logic (Allen-Bradley PLC)", "FreeRTOS", "Raspberry Pi"],
  },
  {
    label: "Testing & Delivery",
    skills: ["Espresso", "JUnit", "Agile/Scrum", "Git/GitHub"],
  },
];

export const stats = [{ value: 2026, suffix: "", label: "Grad Year" }];

export const resume = {
  href: `${import.meta.env.BASE_URL}resume.pdf`,
  filename: "Jonathan_Akabuike_Resume.pdf",
};

export const contact = {
  email: "Jonathanoluchi000@gmail.com",
  linkedin: "https://linkedin.com/in/jonathan-akabuike-591a7b2a4",
  github: "https://github.com/JonathanAkabuike0573",
};
