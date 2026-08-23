# Camry AI — Enterprise Local AI Appliance Website

Official web portal and interactive hardware configurator for Camry AI (Camry One & Camry Pro).

## Deploying to Vercel

This repository is pre-configured for instant zero-configuration deployment to [Vercel](https://vercel.com).

### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: Git Integration (GitHub / GitLab / Bitbucket)
1. Push this repository to your GitHub account.
2. Import the project in your [Vercel Dashboard](https://vercel.com/new).
3. Framework Preset: **Other** / **Static HTML** (Vercel will automatically detect `vercel.json` and the `/api` directory).
4. Click **Deploy**.

## Architecture & Features

- **Static Frontend**: High-performance client-side rendering with hardware customizer, live price calculator, and interactive drawer cart.
- **Serverless API Routes (`/api/*`)**:
  - `POST /api/reserve`: Enterprise reservation submission and ref ID generation.
  - `POST /api/waitlist`: Waitlist email registry.
- **Local Dev Server**: Node.js Express server (`npm start` or `npm run dev`) on port 3000.

