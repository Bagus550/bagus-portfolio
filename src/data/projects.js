// Ganti deskripsi, status, screenshot, dan URL berdasarkan kondisi project yang sebenarnya.
export const projects = [
  {
    id: "bindala-bantuin",
    number: "01",
    title: "Bindala: Bantuin",
    category: "Web Application",
    year: "2026",
    status: "Production",
    description:
      "An interactive, Neo-Brutalism-inspired e-commerce platform offering programming assignment assistance (Web, Flutter, Python/ML, C++, and Arduino IDE) for students and the general public. Built using Tailwind CSS v4 and native JavaScript (following Clean Architecture principles).",
    role: "Full-stack development",
    stack: ["Tailwind", "JavaScript", "Database"],
    useWebPreview: true,
    image: "/images/projects/bindala-bantuin-preview.png",
    imageAlt: "Bindala Bantuin website preview",
    links: {
      demo: "https://bantuin.bindala.my.id",
      github: "https://github.com/Bagus550/bantuin-bindala.git",
    },
    featured: true,
  },
  {
    id: "motocare",
    number: "02",
    title: "MotoCare",
    category: "Mobile Application",
    year: "2026",
    status: "In Development",
    description:
      "A smart motorcycle maintenance assistant mobile application built with Flutter, utilizing Clean Architecture and the BLoC pattern. Features include hybrid spare-part tracking (based on both mileage and time), automatic odometer scanning via on-device OCR (ML Kit), service predictions based on a moving average, and an offline-first storage system (SQLite) that synchronizes with the cloud.",
    role: "Application development",
    stack: ["Flutter", "Dart", "Firebase"],
    image: "/images/projects/motocare.svg",
    imageAlt: "Abstract MotoCare project preview",
    links: { demo: "", github: "https://github.com/Bagus550/motocare-app.git" },
    featured: true,
  },
  {
    id: "bindala",
    number: "03",
    title: "Bindala Undercover",
    category: "Mobile Game",
    year: "2026",
    status: "Prototype",
    description:
      "A social deduction party game built around hidden roles, word-based rounds, and conversations between players.",
    role: "Game development",
    stack: ["Flutter", "JavaScript", "JSON"],
    image: "/images/projects/bindala.svg",
    useWebPreview: true,
    image: "/images/projects/bindala-undercover-preview.png",
    imageAlt: "Bindala Undercover website preview",
    links: { demo: "https://games.bindala.my.id", github: "" },
    featured: true,
  },
];

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Bagus550",
    handle: "github.com/Bagus550",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bagus-setiawan-437730434/",
    handle: "linkedin.com/in/bagus-setiawan-437730434/",
  },
  {
    label: "Email",
    href: "mailto:baguscomp7@gmail.com",
    handle: "hello@example.com",
  },
];
