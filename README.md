# Ayush Raj — Gen AI Engineer Portfolio

- **Live Website:** [https://portfolio-seven-lilac-a3nmy33ti4.vercel.app](https://portfolio-seven-lilac-a3nmy33ti4.vercel.app)
- **GitHub Repository:** [https://github.com/Ayush1016/portfolio](https://github.com/Ayush1016/portfolio)

A modern, dark-first personal portfolio website showcasing **Ayush Raj's** work in Generative AI, Hybrid RAG, Agentic AI workflows (LangGraph & MCP), Document Intelligence, FastAPI backends, Docker optimization, and AWS cloud deployments.

Built with **React 18**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features

- **Warm Minimal Palette** — Light mode default (`#F7F5F0`, `#292B2A`, `#747773`, Burnt Orange `#D66A45`, Muted Sage `#87917B`, `#FFFFFF`, `#E6E3DC`) and matching Dark mode (`#202321`, `#F7F5F0`, `#2B302D`, `#E18A69`, `#A3AD95`, `#414741`), persisted in `localStorage`.
- **Featured Gen AI Case Studies** — Equal, verified **LIVE** presentation of all three projects with interactive slide-over detail drawers, verified metrics, architecture diagrams, challenges/solutions, GitHub links, and live links:
  - **ClaimAI** — Health Insurance Claim Assistant (`Hybrid RAG`, `pgvector`, `RapidOCR`, `LangGraph`, `AWS EC2`)
  - **TravelMind AI** — Intelligent Travel Management Agent (`LangGraph`, `MCP`, `6 Live APIs`, `ARM64 EC2`)
  - **CareerPilot AI** — AI-Powered Resume & Job Intelligence Platform (`AWS Lambda`, `API Gateway v2`, `Neon PostgreSQL 18`)
- **Verified Experience & Credentials** — Extracted directly from Ayush Raj's resume (TCS — UnitedHealth Group project, Chandigarh University B.E. CSE, Microsoft Azure AI-103 & AZ-305).
- **Functional Resume Download** — Serves the verified PDF resume from `public/Ayush_Raj_GenAI_Engineer_Resume.pdf`.
- **Responsive & Accessible** — Mobile, tablet, and desktop layouts, semantic landmarks, keyboard-friendly modals (`Esc` to close), copy-to-clipboard email, and validated contact form (`mailto:` draft).

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```text
portfolio/
├── public/
│   └── Ayush_Raj_GenAI_Engineer_Resume.pdf   # Resume served by Download button
├── src/
│   ├── components/
│   │   ├── ContactSection.tsx                # Direct contact info + validated form
│   │   ├── Navbar.tsx                        # Sticky glass navbar + theme toggle
│   │   ├── ProjectModal.tsx                  # Case study modal with architecture & metrics
│   │   ├── ProjectVisual.tsx                 # Project preview cards & architecture diagrams
│   │   └── SectionHeading.tsx                # Reusable section header
│   ├── data/
│   │   └── portfolio.ts                      # Single source of truth for all content
│   ├── App.tsx                               # Main layout & sections
│   ├── index.css                             # Tailwind layers & subtle utilities
│   └── main.tsx                              # React entry point
├── index.html                                # SEO meta tags & flash-free theme script
├── tailwind.config.js
├── tsconfig.app.json
└── vite.config.ts
```

## Deployment

This project is a static SPA built to `dist/` and ready for zero-cost hosting on **Vercel**, **Netlify**, **GitHub Pages**, or **Cloudflare Pages**:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** `18+`

## Links

- **GitHub:** https://github.com/Ayush1016
- **LinkedIn:** https://www.linkedin.com/in/ayushraj1610
- **Email:** ayushrajar1610@gmail.com
