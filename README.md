# LinkedIn Poster

An AI-assisted LinkedIn content workspace built with **React 19, TypeScript, Vite, Framer Motion**, and **Google Gemini (`@google/generative-ai`)** to draft, refine, preview, and schedule technical posts.

## Features
- **AI Post Creator (`Creator.tsx`)**: Generate draft posts from a topic or refine existing drafts using tone/vibe modes (`Detailed`, `Punchy`, `Thought-Leader`) via Gemini 1.5 Flash (`src/services/ai.ts`).
- **Live Post Preview (`LinkedInPreview.tsx`)**: Preview formatted text and uploaded media before publishing.
- **Dashboard & Scheduler (`Dashboard.tsx`, `Scheduler.tsx`)**: Organize scheduled and published post drafts in a glassmorphism UI.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and add your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Attribution
Built using React, TypeScript, Framer Motion, and AI-assisted development workflows.
