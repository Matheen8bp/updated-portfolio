# Deployment Guide - Get Your Portfolio Online

## Option 1: Vercel (Recommended - Easiest for Next.js)

Vercel is made by the creators of Next.js and offers the easiest deployment.

### Steps:

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js
   - Click "Deploy"
   - Your site will be live in 2-3 minutes!

3. **Your website URL will be:**
   - `https://your-project-name.vercel.app`
   - You can add a custom domain later

---

## Option 2: Netlify

### Steps:

1. **Push to GitHub** (same as above)

2. **Deploy on Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy site"

3. **Your website URL:**
   - `https://your-project-name.netlify.app`

---

## Option 3: GitHub Pages (Free but requires static export)

### Steps:

1. **Update next.config.mjs** to enable static export:
   ```javascript
   output: 'export',
   ```

2. **Build and deploy:**
   ```bash
   npm run build
   ```

3. **Push to GitHub Pages** (requires GitHub Actions or manual upload)

---

## Option 4: Other Platforms

- **Railway**: [railway.app](https://railway.app)
- **Render**: [render.com](https://render.com)
- **AWS Amplify**: [aws.amazon.com/amplify](https://aws.amazon.com/amplify)
- **DigitalOcean App Platform**: [digitalocean.com](https://digitalocean.com)

---

## Quick Start with Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy from your project folder:
   ```bash
   vercel
   ```

3. Follow the prompts - it's that simple!

---

## After Deployment

- Your site will have a URL like: `https://your-name.vercel.app`
- You can add a custom domain in Vercel settings
- Updates: Just push to GitHub, Vercel auto-deploys!

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment

