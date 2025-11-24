# Deployment Guide

This guide covers deploying the Appscrip PLP Demo to Netlify.

## Prerequisites

- A GitHub account
- A Netlify account (sign up at [netlify.com](https://www.netlify.com))
- Node.js 20+ installed locally (for testing builds)

## Step 1: Prepare GitHub Repository

1. **Initialize Git** (if not already done):
   ```bash
   cd plp-app
   git add .
   git commit -m "Initial commit: Appscrip PLP implementation"
   ```

2. **Create GitHub Repository**:
   - Go to [github.com](https://github.com) and create a new repository
   - Name it: `Appscrip-task-<your-name>` (replace `<your-name>` with your actual name)
   - Do NOT initialize with README, .gitignore, or license (we already have these)

3. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/<your-username>/Appscrip-task-<your-name>.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Deploy to Netlify

### Option A: Deploy via Netlify Dashboard (Recommended)

1. **Log in to Netlify**:
   - Visit [app.netlify.com](https://app.netlify.com)
   - Sign in with your GitHub account

2. **Import Site**:
   - Click "Add new site" → "Import an existing project"
   - Select "Deploy with GitHub"
   - Authorize Netlify to access your GitHub repositories
   - Select your repository: `Appscrip-task-<your-name>`

3. **Configure Build Settings**:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - Netlify should auto-detect Next.js and configure these automatically

4. **Deploy**:
   - Click "Deploy site"
   - Wait for the build to complete (usually 2-3 minutes)

5. **Update Site Name** (Optional):
   - Go to Site settings → General → Site details
   - Change the site name to something memorable
   - Your site will be available at `https://<your-site-name>.netlify.app`

### Option B: Deploy via Netlify CLI

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Initialize Site**:
   ```bash
   cd plp-app
   netlify init
   ```
   - Follow the prompts to link your site
   - Choose "Create & configure a new site"
   - Select your team
   - The CLI will detect Next.js automatically

4. **Deploy**:
   ```bash
   netlify deploy --build --prod
   ```

## Step 3: Verify Deployment

After deployment, verify:

1. **Homepage loads**: Visit your Netlify URL
2. **Products display**: Check that products from Fakestore API are visible
3. **SSR works**: View page source to confirm server-rendered HTML
4. **Responsive design**: Test on mobile/tablet viewports
5. **SEO metadata**: Inspect `<head>` for title, description, and schema markup

## Step 4: Environment Variables (If Needed)

Currently, no environment variables are required. If you need to add them later:

1. Go to Netlify Dashboard → Site settings → Environment variables
2. Add key-value pairs as needed
3. Redeploy the site

## Step 5: Custom Domain (Optional)

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow Netlify's DNS configuration instructions

## Troubleshooting

### Build Fails

- **Check build logs**: Netlify Dashboard → Deploys → Click on failed deploy
- **Common issues**:
  - Node version mismatch: Ensure `NODE_VERSION = "20"` in `netlify.toml`
  - Missing dependencies: Run `npm install` locally and commit `package-lock.json`
  - TypeScript errors: Run `npm run lint` locally first

### Images Not Loading

- Verify `next.config.ts` has correct `remotePatterns` for Fakestore API
- Check Netlify build logs for image optimization errors

### SSR Not Working

- Ensure `@netlify/plugin-nextjs` is installed (auto-installed by Netlify)
- Check that `netlify.toml` includes the Next.js plugin configuration

## Continuous Deployment

Netlify automatically deploys when you push to your main branch:

1. Make changes locally
2. Commit and push:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push origin main
   ```
3. Netlify will automatically trigger a new deployment

## Performance Optimization

After deployment, consider:

- Enable Netlify's image optimization (if using Netlify Image CDN)
- Configure caching headers in `netlify.toml` if needed
- Monitor build times and optimize if they exceed 5 minutes

## Support

For issues specific to:
- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **Next.js**: [nextjs.org/docs](https://nextjs.org/docs)
- **This project**: Check the main README.md

---

**Deployment Status**: ✅ Ready for production

**Last Updated**: 2024

