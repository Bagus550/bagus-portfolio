// Ganti deskripsi, status, screenshot, dan URL berdasarkan kondisi project yang sebenarnya.
export const projects = [
  {
    id: "jobmatch",
    number: "01",
    title: "JobMatch.ID",
    category: "Web Application",
    year: "2026",
    status: "In Development",
    description:
      "A job matching platform designed to connect candidates with relevant opportunities through a more focused digital experience.",
    role: "Full-stack development",
    stack: ["React", "Python", "FastAPI", "Database"],
    image: "/images/projects/jobmatch.svg",
    imageAlt: "Abstract JobMatch.ID project preview",
    links: { demo: "", github: "" },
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
      "A motorcycle care companion focused on maintenance records, vehicle information, and timely spare-part replacement reminders.",
    role: "Application development",
    stack: ["Flutter", "Dart", "Firebase"],
    image: "/images/projects/motocare.svg",
    imageAlt: "Abstract MotoCare project preview",
    links: { demo: "", github: "" },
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
    imageAlt: "Abstract Bindala Undercover project preview",
    links: { demo: "", github: "" },
    featured: true,
  },
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/", handle: "github.com/yourusername" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", handle: "linkedin.com/in/yourusername" },
  { label: "Email", href: "mailto:hello@example.com", handle: "hello@example.com" },
];