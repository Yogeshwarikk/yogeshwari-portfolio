# Yogeshwari K K — Portfolio

A premium, production-ready developer portfolio built with Next.js 14 (App Router), Tailwind CSS, and Framer Motion. Features an AI-powered chatbot, animated sections, and a black & white editorial design.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Language**: TypeScript (strict)
- **Icons**: Lucide React
- **AI Chatbot**: Anthropic Claude API (with smart fallback)
- **Deployment**: Vercel

---

## Folder Structure

```
yogeshwari-portfolio/
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts          # AI chatbot API
│   │   └── contact/
│   │       └── route.ts          # Contact form API
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── Chatbot.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── .env.local.example
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json
```

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Set up environment variables
cp .env.local.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

# 3. Start development server
npm run dev

# Open http://localhost:3000
```

> The chatbot works without an API key using smart predefined responses.

---

## Build for Production

```bash
npm run build
npm start
```

---

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Yogeshwari KK Portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/yogeshwari-portfolio.git
git push -u origin main
```

---

## Deploy on Vercel

### Option 1: Vercel CLI

```bash
npm install -g vercel
vercel
# Follow the prompts — it auto-detects Next.js
```

### Option 2: Vercel Dashboard (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Done! Your site is live.

### Add Environment Variables on Vercel

1. Go to your project → **Settings** → **Environment Variables**
2. Add `ANTHROPIC_API_KEY` with your API key value
3. Redeploy — the AI chatbot will be fully powered by Claude

---

## Features

- **Hero** — Typewriter animation, animated name, stats row
- **About** — Summary, highlights grid, education badge
- **Experience** — Timeline layout with alternating sides
- **Projects** — Featured cards + grid, hover animations, live/GitHub links
- **Skills** — Animated progress bars, categorized, certifications
- **Contact** — Working form with API route, social links
- **AI Chatbot** — Floating button, Claude-powered with smart fallback
- **SEO** — Full metadata, Open Graph, Twitter cards
- **Performance** — Code splitting, lazy animations, fast loading
- **Design** — Black & white editorial theme, Cormorant Garamond + DM Sans

---

## Customization

- **Colors**: Edit `tailwind.config.ts` and `globals.css` CSS variables
- **Content**: All data is in each component file — edit directly
- **Fonts**: Change Google Fonts import in `globals.css`
- **Email**: Integrate Resend/SendGrid in `app/api/contact/route.ts`
