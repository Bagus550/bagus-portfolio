# Bagus — Software Developer Portfolio

Personal portfolio website with a dark minimalist, monochrome, Swiss/editorial visual direction. Built with React, JavaScript, Vite, Tailwind CSS v4, Motion, and Lucide React.

## Features

- Single-page portfolio: Hero, About, Selected Work, Expertise, Journey, Contact.
- Responsive desktop, tablet, and mobile layouts.
- Monochrome design tokens and reusable UI components.
- Scroll reveal and subtle entrance animations.
- Mobile navigation and sticky/compact header.
- Project content managed from JavaScript data files.
- Download CV link (add your own PDF).
- SEO basics, Open Graph metadata, favicon, and robots.txt.
- Respects `prefers-reduced-motion`.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build in dist/
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```

## Project structure

```text
public/
  cv/                    # Place Bagus-CV.pdf here
  images/projects/       # Project preview images
  favicon.svg
src/
  components/
    layout/               # Navbar and Footer
    sections/             # Main page sections
    ui/                   # Reusable UI components
  data/                   # Projects, skills, social links, journey
  styles/index.css        # Design tokens, layout, responsive styles
  App.jsx
  main.jsx
index.html
vite.config.js
```

## Personalization checklist

Before publishing, update the following:

1. **Contact details:** Edit `socialLinks` in `src/data/projects.js`. Replace the example email and profile URLs with your real accounts.
2. **CV:** Add your PDF as `public/cv/Bagus-CV.pdf`. The download button already points to this path.
3. **Project details:** Review `src/data/projects.js`. Confirm descriptions, year, role, status, technologies, screenshots, demo URLs, and repository URLs.
4. **Skills:** Review `src/data/skills.js`. Remove technologies you do not actively use or cannot discuss confidently.
5. **Journey:** Replace the sample timeline in `src/data/skills.js` with accurate education, experience, or milestones.
6. **SEO:** Update the title, description, and Open Graph image in `index.html`. Add `public/images/og-image.png` (recommended 1200 × 630).
7. **Project images:** Replace the included SVG concept previews with real screenshots when available. The included images are placeholders, not screenshots of actual products.
8. **Availability:** Edit the availability label in `src/components/sections/Hero.jsx` if you do not want to imply that you are open to work.

## Updating a project

Add or edit an object in `src/data/projects.js`:

```js
{
  id: "project-slug",
  number: "04",
  title: "Project Name",
  category: "Web Application",
  year: "2026",
  status: "In Development",
  description: "A concise and accurate project description.",
  role: "Your actual contribution",
  stack: ["React", "JavaScript"],
  image: "/images/projects/project-name.webp",
  imageAlt: "Description of the project screenshot",
  links: {
    demo: "https://example.com",
    github: "https://github.com/username/repository"
  },
  featured: true
}
```

Put the image file in `public/images/projects/`. Use optimized WebP or AVIF for screenshots.

## Styling

Tailwind CSS v4 is enabled through `@tailwindcss/vite`. The initial design uses a small set of hand-authored CSS rules in `src/styles/index.css` to keep the editorial layout precise and easy to tune. Use the CSS variables at the top of that file when changing the monochrome palette.

## Deployment on Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

No backend or environment variables are required for the current static portfolio.

## Notes

- The email link opens the visitor's configured email application; no contact form backend is included.
- Project demo and repository links are intentionally empty until real URLs are provided.
- The CV file is not included. Add your own PDF before publishing.
- The current project previews are locally bundled SVG concept placeholders.
