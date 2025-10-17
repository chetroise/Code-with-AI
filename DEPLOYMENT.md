# Deployment Guide for Non-Technical Users

This guide walks you through deploying the project to production without needing command-line expertise. It focuses on **Vercel** as the primary hosting option and offers alternatives if Vercel is unavailable. You will also learn how to update the site after deployment and how to troubleshoot common issues.

---

## 1. Deploying to Vercel (Recommended)

Vercel provides an automated workflow that connects directly to GitHub. Every time changes are pushed to the main branch, Vercel rebuilds and redeploys the site for you.

### 1.1 Prerequisites

- A GitHub repository containing the project code (already supplied in this ticket).
- A GitHub account with access to the repository.
- An email address to create a Vercel account.

### 1.2 Create a Vercel Account

1. Navigate to [https://vercel.com/signup](https://vercel.com/signup).
2. Choose **Continue with GitHub** (recommended). Authorize Vercel to access your GitHub account when prompted.
3. Complete profile setup (organization name, team size, etc.) using the on-screen wizard.

### 1.3 Import the Project from GitHub

1. On your Vercel dashboard, click **Add New… → Project**.
2. Vercel will list your GitHub repositories. Locate this repository and click **Import**.
3. Confirm the project settings. The defaults typically work:
   - **Framework Preset**: "Other" or "Next.js" depending on the framework (Vercel auto-detects this).
   - **Root Directory**: `/` (unless your project lives in a subfolder).

### 1.4 Configure Environment Variables (If Needed)

If your project relies on environment variables:

1. In the **Environment Variables** section, click **Add**.
2. Enter the **Name** (e.g., `API_KEY`) and the **Value** provided by your team.
3. Click **Save**. Repeat for each required variable.
4. Ensure the **Environment** toggle includes **Production** so values are available during deployment.

If no environment variables are needed, you can skip this step.

### 1.5 Trigger the First Deploy

1. Click **Deploy** at the bottom of the configuration page.
2. Vercel will install dependencies and build the project. Progress appears in real-time logs.
3. Once complete, Vercel provides a unique production URL (e.g., `https://your-project.vercel.app`).
4. Open the URL to verify the site is live.

### 1.6 Optional: Custom Domain

1. In the project dashboard, go to **Settings → Domains → Add**.
2. Enter your custom domain (e.g., `example.com`).
3. Follow Vercel’s DNS instructions or allow Vercel to manage records if you purchased the domain through them.

---

## 2. Alternatives When Vercel Is Not Available

### 2.1 Static Export (Self-Hosting)

If your project can be statically exported, create a folder containing all HTML, CSS, and JavaScript files, then host it on any static hosting service.

1. Install dependencies locally (developer assistance may be required):
   ```bash
   npm install
   ```
2. Build the project:
   ```bash
   npm run build
   ```
3. Export the static files (for frameworks like Next.js):
   ```bash
   npm run export
   ```
4. The static files appear in the `out/` directory (or a directory specified by your framework). Upload this folder to any static host such as GitHub Pages, Amazon S3, or an internal web server.

### 2.2 Deploying to Netlify

Netlify offers a user-friendly Git-based deployment similar to Vercel.

1. Create an account at [https://app.netlify.com/signup](https://app.netlify.com/signup) or log in.
2. Click **Add new site → Import an existing project**.
3. Choose **Deploy with GitHub** and authorize Netlify to access your repositories if prompted.
4. Select this repository and configure build settings:
   - **Branch to deploy**: `main`
   - **Build command**: `npm run build`
   - **Publish directory**: `out/` (update to your project’s actual build output, e.g., `dist/` or `build/`)
5. Click **Deploy site**. Netlify will build the project and provide a live URL once complete.

---

## 3. Updating the Site After Deployment

### 3.1 Using Git Workflows

- **Vercel**: Any commit merged into the `main` branch automatically triggers a new deployment. You receive preview deploys for every pull request before merging.
- **Netlify**: Works similarly; pushes to the configured branch trigger deployments.

### 3.2 Manual Redeploys

- On **Vercel**, open the project, go to the **Deployments** tab, and click **Redeploy** on any previous build if you need to re-run it.
- On **Netlify**, open the **Deploys** tab and use **Trigger deploy → Clear cache and deploy site** if you suspect cached build artifacts are causing issues.

### 3.3 Managing Versions and Rollbacks

- Both platforms allow you to promote a previous deployment to production.
  - **Vercel**: Hover over an older deployment and click **Promote to Production**.
  - **Netlify**: Click **Rollback to this deploy** on the chosen deployment.

### 3.4 Verifying a Successful Deployment

1. Confirm the deployment status is **Ready** (Vercel) or **Published** (Netlify).
2. Open the live URL in a browser and ensure the latest changes appear.
3. Perform a quick check across key pages or features. If the site includes forms or interactive elements, test them to confirm functionality.
4. (Optional) Use [https://www.webpagetest.org](https://www.webpagetest.org) or browser developer tools to confirm no console errors appear.

---

## 4. Troubleshooting Common Issues

### 4.1 Build Failures

- **Symptoms**: Deployment logs show errors such as "Build command failed" or "Module not found".
- **Fixes**:
  - Verify the `build command` matches your project scripts (`npm run build`, `yarn build`, etc.).
  - Check deployment logs for the exact error message and consult a developer if code changes are needed.
  - Ensure the `package.json` file includes all necessary scripts.

### 4.2 Missing Dependencies

- **Symptoms**: Errors like `Cannot find module` or `npm ERR! missing script`.
- **Fixes**:
  - Confirm `package.json` lists the dependency under `dependencies` or `devDependencies`.
  - If the dependency is private, the hosting platform needs access credentials (e.g., GitHub PAT). Configure those credentials as environment variables.
  - Re-run the deployment after updating dependencies in the repository and committing the lockfile (`package-lock.json` or `yarn.lock`).

### 4.3 Environment Variable Issues

- **Symptoms**: Features relying on APIs fail or return blank data; logs mention `undefined` environment values.
- **Fixes**:
  - Double-check variable names match exactly (case-sensitive).
  - Ensure variables are set for the correct environment (Production vs. Preview).
  - If values changed, update them in Vercel/Netlify and redeploy.

### 4.4 Cached Builds or Stale Content

- **Symptoms**: Content doesn’t update after a successful deploy.
- **Fixes**:
  - Trigger a redeploy with cache clearing (Netlify) or use Vercel’s "Redeploy" option.
  - Clear browser cache or open the site in a private window.

### 4.5 Domain or HTTPS Problems

- **Symptoms**: Custom domain shows a DNS error or invalid certificate warning.
- **Fixes**:
  - Confirm DNS records (A, CNAME) point to Vercel/Netlify as instructed.
  - Allow 24–48 hours for DNS propagation.
  - On Vercel, use **Settings → Domains → Troubleshoot** to identify misconfigurations.
  - On Netlify, verify the domain is added under **Domain management** and that HTTPS is enabled via Let’s Encrypt.

---

## 5. Getting Help

If any step is unclear or you encounter errors not covered here:

- Share the deployment logs with a developer or system administrator.
- Consult Vercel’s support documentation: [https://vercel.com/docs](https://vercel.com/docs)
- Consult Netlify’s documentation: [https://docs.netlify.com](https://docs.netlify.com)

Once the site is live and verified, you are ready to share the production URL with stakeholders.
