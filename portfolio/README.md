# Ramya K — Portfolio

A modern, dark-themed, glassmorphic portfolio built with React, Tailwind CSS, and Framer Motion — generated entirely from Ramya K's resume content.

## Tech Stack
- React 18 + Vite
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)

## Folder Structure
```
portfolio/
├── public/
│   ├── favicon.svg
│   └── Ramya_K_Resume.pdf       # downloadable resume (Resume Download buttons)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Certifications.jsx   # also renders Achievements
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Loader.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── Cursor.jsx
│   │   └── ParticleBackground.jsx
│   ├── data.js                  # single source of truth for all resume content
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Installation

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

## Build for Production

```bash
npm run build
npm run preview   # optional, preview the production build locally
```

The production build is output to `dist/`.

## Updating Content

All resume content lives in `src/data.js`. Edit `profile`, `about`, `skills`, `experience`, `projects`, `education`, `certifications`, and `achievements` there — every section reads from this one file.

To swap the downloadable resume, replace `public/Ramya_K_Resume.pdf` (keep the same filename, or update `profile.resumeFile` in `src/data.js`).

## Deployment

### Vercel
1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Click **Deploy**.

Or via CLI:
```bash
npm install -g vercel
vercel
vercel --prod
```

### Netlify
1. Push this project to a GitHub repository.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Click **Deploy site**.

Or via CLI:
```bash
npm install -g netlify-cli
netlify deploy --build
netlify deploy --prod
```

## Accessibility & Performance Notes
- Respects `prefers-reduced-motion` (animations are disabled for users who request it).
- Visible focus rings on all interactive elements.
- Semantic landmarks (`header`, `main`, `footer`) and labeled icon-only buttons.
- Particle background and custom cursor are decorative and `aria-hidden`/disabled on touch devices.
