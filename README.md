<div align="center">

# 🚀 Mutpur Akhil Reddy — Portfolio

**AI/ML Engineer | Deep Learning Enthusiast | B.Tech CSE (AI & ML)**

[![Live Demo](https://img.shields.io/badge/Live-Demo-00ffcc?style=for-the-badge&logo=vercel&logoColor=white)](https://ai.studio/apps/a71dfed4-d8be-4ae2-8f25-505c8d7d8ee4)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/akhil-reddy-458a21292)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/akhil2303a52315)

</div>

---

## ✨ About

A modern, responsive personal portfolio showcasing my skills, projects, certifications, and experience in AI/ML engineering. Built with **React**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion** for smooth animations and a premium dark-themed design.

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | React 19, TypeScript, Tailwind CSS v4 |
| **Animations** | Framer Motion (motion/react) |
| **Icons** | Lucide React |
| **Backend** | Firebase Firestore (message storage) |
| **Email** | FormSubmit (contact form email forwarding) |
| **Build Tool** | Vite 6 |
| **Fonts** | Inter, Space Grotesk, JetBrains Mono |

## 📋 Features

- ⚡ **Blazing fast** — Built with Vite for instant dev & optimized production builds
- 🎨 **Premium dark theme** — Glassmorphism, accent gradients, and subtle grid background
- 🎬 **Smooth animations** — Framer Motion scroll-triggered & hover micro-animations
- 📱 **Fully responsive** — Mobile-first design that looks great on all screen sizes
- 📧 **Working contact form** — Sends emails via [FormSubmit](https://formsubmit.co/) + stores messages in Firebase Firestore
- 🏆 **Certifications** — Oracle, IBM, Accenture AI certifications with verification links
- 📄 **Patent showcase** — Published patent: AI-based Smart Farming System
- 🧠 **Skills grid** — C++, Python, ML, DL, Computer Vision, and more

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/akhil2303a52315/PORTFOLIO.git
   cd PORTFOLIO
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your API keys:
   - `GEMINI_API_KEY` — Your Google Gemini API key

4. **Run the development server**
   ```bash
   npm run dev
   ```
   The app will be running at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
PORTFOLIO/
├── src/
│   ├── App.tsx              # Main application component
│   ├── firebase.ts          # Firebase configuration & initialization
│   ├── index.css            # Global styles, theme & design tokens
│   └── main.tsx             # React entry point
├── firebase-applet-config.json  # Firebase project configuration
├── firestore.rules          # Firestore security rules
├── vite.config.ts           # Vite build configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Dependencies & scripts
└── index.html               # HTML entry point
```

## 📧 Contact Form Setup

The contact form uses **[FormSubmit](https://formsubmit.co/)** for email delivery:

1. On the **first form submission**, FormSubmit sends a verification email to the target address
2. Click the verification link in the email to activate the form
3. All subsequent submissions will be forwarded as emails automatically
4. Messages are also saved to **Firebase Firestore** as a backup record

> **Note:** FormSubmit is free for up to 200 emails/month with no API key required.

## 📜 Sections

| Section | Description |
|---------|-------------|
| **Hero** | Name, tagline, social links, CGPA & graduation year |
| **Skills** | Languages, Specialized skills, Platforms, Coursework |
| **Experience** | AI/ML Intern at AICTE (Jul–Sep 2024) |
| **Education** | B.Tech CSE (AI & ML) at SR University (2023–2027) |
| **Projects** | Smart Grid Load Forecasting, AI Fitness Tracker |
| **Publications** | AI-based Smart Farming System (Patent) |
| **Certifications** | Oracle AI, Oracle GenAI, IBM ML, Accenture AI |
| **Contact** | Email form with FormSubmit integration |

## 📄 License

© 2026 Mutpur Akhil Reddy. All rights reserved.

---

<div align="center">
  
**Built with ❤️ using React, TypeScript & Tailwind CSS**

</div>
