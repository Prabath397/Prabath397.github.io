# Prabath Jayasuriya - AI-Powered Developer Portfolio

A modern, responsive developer portfolio for **Prabath Udayanga Jayasuriya** featuring an integrated **"Ask My Portfolio" AI Assistant** powered by **OpenRouter**.

🌐 **Live Site:** [https://Prabath397.github.io](https://Prabath397.github.io)

---

## Overview

This repository powers my personal developer portfolio, combining a high-performance **React 19** frontend with an intelligent **OpenRouter-powered AI assistant** backend. Visitors can explore my background, technical skills, featured full-stack projects, education, achievements, and credentials, or interact with the AI assistant to ask questions about my experience.

The assistant is strictly grounded in verified portfolio data and declines to hallucinate unlisted claims.

---

## Highlights

- **"Ask My Portfolio" AI Assistant:** Floating chat widget powered by OpenRouter with low-temperature grounding to answer questions about projects, stack, experience, and background.
- **Responsive Design:** Optimized layout for desktop, tablet, and mobile screens.
- **Theme Switcher:** Seamless Dark and Light theme toggle with `localStorage` persistence.
- **Interactive Certificate Previews:** In-browser high-resolution certificate viewing with LinkedIn verification links.
- **Project Showcase:** Highlights full-stack applications, live demonstrations, and GitHub repositories.
- **Downloadable CV:** Direct access to up-to-date curriculum vitae.
- **Security & Performance:** Server-isolated API keys, rate-limiting, Helmet security headers, and static CDN delivery.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 6, Custom Modular CSS, Font Awesome 6, Inter font |
| **Backend & API** | Node.js, Express 5, Helmet, CORS, Express-Rate-Limit |
| **AI Integration** | OpenRouter Chat Completions API |
| **Grounding Strategy** | Context Injection with strict negative-constraint system prompt |
| **Hosting** | GitHub Pages (Frontend) & Vercel Serverless (AI Chat API) |

---

## Project Structure

```text
.
├── api/                    # Serverless API routes (POST /api/chat)
│   └── chat.js
├── client/                 # React 19 + Vite 6 Frontend
│   ├── public/             # Static assets (CV, certificate images, favicon)
│   ├── src/
│   │   ├── components/     # Layout, sections, UI, and Chat components
│   │   ├── context/        # ThemeContext (Light & Dark modes)
│   │   ├── data/           # Portfolio dataset for client rendering
│   │   ├── hooks/          # Custom hooks (useTheme, useScrollSpy, useChat)
│   │   └── styles/         # CSS variables & modular component styles
│   ├── index.html
│   └── vite.config.js
├── server/                 # Node.js + Express 5 Backend
│   ├── data/               # Structured JSON knowledge base files
│   ├── src/
│   │   ├── middleware/     # CORS, Helmet, rate limiting, validation
│   │   ├── prompts/        # Grounded system prompt instructions
│   │   ├── routes/         # Express chat & health routes
│   │   ├── services/       # OpenRouter API & portfolio knowledge loader
│   │   ├── app.js          # Shared Express app config
│   │   └── index.js        # Local server entry point
│   └── package.json
├── .env.example            # Environment variable template
└── package.json            # Root workspace scripts
```

---

## Local Development Workflow

### 1. Prerequisites
- **Node.js** 18+ and **npm** 9+
- An **OpenRouter API key** (from [OpenRouter](https://openrouter.ai/))

### 2. Installation
Install all dependencies:

```bash
npm run install:all
```

### 3. Environment Variables
Create your local environment file:

```bash
cp .env.example server/.env
```

Open `server/.env` and add your OpenRouter API key:
```env
AI_PROVIDER=openrouter
AI_BASE_URL=https://openrouter.ai/api/v1
AI_API_KEY=your_actual_openrouter_api_key_here
AI_MODEL=openai/gpt-oss-120b
PORT=3001
NODE_ENV=development
ALLOWED_ORIGIN=http://localhost:5173
```

For the deployed Vercel API, add the same `AI_PROVIDER`, `AI_BASE_URL`, `AI_API_KEY`, and `AI_MODEL` variables in the Vercel project's Environment Variables settings. Keep `AI_API_KEY` private and out of Git.

---

## Contact

- **Name:** Prabath Udayanga Jayasuriya
- **Email:** [prabathjayasuriya2003@gmail.com](mailto:prabathjayasuriya2003@gmail.com)
- **LinkedIn:** [prabath-jayasuriya](https://www.linkedin.com/in/prabath-jayasuriya)
- **GitHub:** [Prabath397](https://github.com/Prabath397)

---

## License

MIT License - see [LICENSE.txt](LICENSE.txt)
