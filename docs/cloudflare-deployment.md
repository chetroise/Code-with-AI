# Cloudflare Pages Deployment Guide

This guide will walk you through deploying your Next.js application to Cloudflare Pages, step by step. No technical expertise required!

## Table of Contents
- [Why Cloudflare Pages?](#why-cloudflare-pages)
- [Prerequisites](#prerequisites)
- [Screenshot Checklist](#screenshot-checklist)
- [Step 1: Create a Cloudflare Account](#step-1-create-a-cloudflare-account)
- [Step 2: Prepare Your Next.js Project](#step-2-prepare-your-nextjs-project)
- [Step 3: Connect Your GitHub Repository](#step-3-connect-your-github-repository)
- [Step 4: Configure Build Settings](#step-4-configure-build-settings)
- [Step 5: Set Up Environment Variables](#step-5-set-up-environment-variables)
- [Step 6: Deploy Your Application](#step-6-deploy-your-application)
- [Step 7: Configure Custom Domain (Optional)](#step-7-configure-custom-domain-optional)
- [Step 8: SSL/HTTPS Setup](#step-8-sslhttps-setup)
- [Troubleshooting Common Issues](#troubleshooting-common-issues)
- [Cloudflare Pages vs Vercel](#cloudflare-pages-vs-vercel)

---

## Why Cloudflare Pages?

Cloudflare Pages is a powerful platform for deploying static websites and modern web applications. Here's why you might choose it:

- **Free Unlimited Bandwidth**: No limits on how many people can visit your site
- **Global CDN**: Lightning-fast loading times worldwide with 300+ data centers
- **Better Performance in China**: Faster access for users in Asia-Pacific regions
- **Automatic SSL**: Free HTTPS certificates with no configuration needed
- **Built-in DDoS Protection**: Enterprise-grade security included
- **Git Integration**: Automatic deployments when you push code to GitHub
- **Zero Cost**: Generous free tier that's suitable for most projects

---

## Prerequisites

Before you begin, make sure you have:

- A GitHub account with your project repository
- Your Next.js project pushed to GitHub
- Basic familiarity with GitHub (how to push code)
- An email address for creating a Cloudflare account

---

## Screenshot Checklist

Throughout this guide, you may want to capture screenshots for documentation or troubleshooting. Here are the most important screens to capture:

**Essential Screenshots:**
1. **Cloudflare Dashboard** - Initial "Workers & Pages" section showing "Create application" button
2. **Connect to Git** - Screen showing GitHub/GitLab connection options
3. **Build Configuration** - Complete build settings page with all fields filled in
4. **Successful Deployment** - The deployment success page showing your live site URL
5. **SSL Certificate Status** - Browser address bar showing the green padlock icon

**Optional but Helpful:**
6. **GitHub Authorization** - GitHub permissions page (for reference)
7. **Environment Variables** - Screenshot of configured environment variables (be careful not to expose sensitive values!)
8. **Custom Domain Setup** - DNS configuration page
9. **Build Logs** - Successful build log output
10. **Deployment History** - List of deployments in the dashboard

**Pro Tip**: When capturing screenshots of sensitive information (like environment variables), use your image editor to blur or redact any API keys, tokens, or passwords before sharing.

---

## Step 1: Create a Cloudflare Account

### 1.1 Sign Up for Cloudflare

1. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
2. Click on **"Sign up"** in the top right corner
3. Enter your email address and create a strong password
4. Click **"Create Account"**
5. Check your email for a verification link and click it to verify your account

### 1.2 Navigate to Cloudflare Pages

1. After logging in, you'll see the Cloudflare dashboard
2. Look for **"Workers & Pages"** in the left sidebar
3. Click on it to open the Workers & Pages section
4. Click on the **"Create application"** button
5. Select the **"Pages"** tab

**Success Indicator**: You should now see a screen that says "Connect to Git" with options to connect GitHub or GitLab.

📸 **Screenshot reference**: Capture the "Workers & Pages" overview showing the "Create application" button (Screenshot #1).

---

## Step 2: Prepare Your Next.js Project

Cloudflare Pages works best with static exports of Next.js applications. You need to configure your project for static export.

### 2.1 Update Your Next.js Configuration

Create or update your `next.config.js` file in the root of your project:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
```

**What this does**:
- `output: 'export'`: Tells Next.js to generate a static HTML export
- `images.unoptimized: true`: Disables Next.js image optimization (required for static export)

### 2.2 Update Your Build Script

Check your `package.json` file and ensure you have the correct build script:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

**Note**: With `output: 'export'` in your config, `next build` will automatically create a static export in the `out` directory.

### 2.3 Test Locally

Before deploying, test that your static export works:

```bash
npm run build
```

**Expected Output**:
```
✓ Collecting page data
✓ Generating static pages (X/X)
✓ Finalizing page optimization

Route (pages)                              Size     First Load JS
┌ ○ /                                      XXX kB          XXX kB
└ ○ /404                                   XXX kB          XXX kB
+ First Load JS shared by all              XXX kB
  ├ chunks/framework-XXXXX.js              XXX kB
  └ chunks/main-XXXXX.js                   XXX kB

Export successful. Files written to /path/to/your/project/out
```

**Success Indicator**: You should see an `out` directory created in your project with HTML files inside.

### 2.4 Commit and Push Changes

```bash
git add next.config.js package.json
git commit -m "Configure Next.js for static export"
git push origin main
```

Replace `main` with your default branch name if different (might be `master`).

---

## Step 3: Connect Your GitHub Repository

### 3.1 Authorize GitHub Access

1. On the Cloudflare Pages "Connect to Git" screen, click **"Connect GitHub"**
2. A popup window will appear asking you to authorize Cloudflare Pages
3. Click **"Authorize Cloudflare Pages"**
4. If prompted, enter your GitHub password to confirm

### 3.2 Select Your Repository

1. You'll see a list of your GitHub repositories
2. If you don't see your repository:
   - Click **"+ Add account"** or **"Configure GitHub Access"**
   - Select which repositories Cloudflare can access (all or specific ones)
   - Save your selection
3. Find your project repository in the list
4. Click **"Begin setup"** next to your repository

**Success Indicator**: You should now see the "Set up builds and deployments" configuration screen.

📸 **Screenshot reference**: Capture the "Connect to Git" screen (Screenshot #2) and the GitHub authorization page (Screenshot #6).

---

## Step 4: Configure Build Settings

This is where you tell Cloudflare how to build your Next.js application.

### 4.1 Project Name

1. **Project name**: Enter a name for your project (this will be part of your URL)
   - Example: `my-awesome-app` will give you `my-awesome-app.pages.dev`
   - Use lowercase letters, numbers, and hyphens only

### 4.2 Production Branch

1. **Production branch**: Select your main branch (usually `main` or `master`)
   - This is the branch that will be automatically deployed to your production site

### 4.3 Build Settings

Configure these important settings:

**Framework preset**: 
- Select **"Next.js (Static HTML Export)"** from the dropdown
- If you don't see this option, select **"None"** and configure manually

**Build command**:
```bash
npm run build
```

**Build output directory**:
```bash
out
```

**Root directory (optional)**: 
- Leave blank unless your Next.js app is in a subdirectory

### 4.4 Node.js Version (if needed)

By default, Cloudflare uses a recent Node.js version. If you need a specific version, you'll set it as an environment variable in the next step.

**Success Indicator**: All fields should be filled in with the correct values before proceeding.

📸 **Screenshot reference**: Capture the full build settings page before clicking "Save and Deploy" (Screenshot #3).

---

## Step 5: Set Up Environment Variables

Environment variables store sensitive information like API keys and configuration values.

### 5.1 When Do You Need Environment Variables?

You need environment variables if your application uses:
- API keys (e.g., Google Maps, Stripe)
- Database connection strings
- Third-party service credentials
- Feature flags or configuration values

### 5.2 Adding Environment Variables

1. On the build settings page, scroll down to **"Environment variables"**
2. Click **"Add variable"**
3. For each variable you need:
   - **Variable name**: Enter the variable name (e.g., `NEXT_PUBLIC_API_URL`)
   - **Value**: Enter the variable value
   - **Environment**: Choose "Production" or "Preview" (or both)

### 5.3 Important Notes About Environment Variables

**Client-side variables**:
- Must start with `NEXT_PUBLIC_` to be available in the browser
- Example: `NEXT_PUBLIC_API_KEY`

**Server-side variables**:
- Don't need the `NEXT_PUBLIC_` prefix
- **Note**: These won't work with static exports! Only use `NEXT_PUBLIC_` variables

**Setting Node.js Version** (if needed):
- Variable name: `NODE_VERSION`
- Value: `18.17.0` (or your required version)

### 5.4 Example Configuration

```
NEXT_PUBLIC_API_URL = https://api.example.com
NEXT_PUBLIC_SITE_NAME = My Awesome App
NODE_VERSION = 18.17.0
```

**Success Indicator**: All necessary environment variables are added and saved.

📸 **Screenshot reference**: If documenting your setup, capture the environment variables screen (Screenshot #7) but remember to blur sensitive values!

---

## Step 6: Deploy Your Application

### 6.1 Start Your First Deployment

1. After configuring build settings and environment variables, scroll to the bottom
2. Click the **"Save and Deploy"** button
3. You'll be taken to the deployment dashboard

### 6.2 Monitor the Deployment

1. You'll see a build log with real-time updates
2. The build process typically takes 2-5 minutes
3. Watch for these stages:
   - **Initializing build environment**: Setting up Node.js and dependencies
   - **Cloning repository**: Downloading your code from GitHub
   - **Installing dependencies**: Running `npm install`
   - **Building application**: Running `npm run build`
   - **Deploying**: Publishing your site to Cloudflare's network

### 6.3 Deployment Success

When deployment succeeds, you'll see:
- **✓ Success**: Deployed successfully
- **View deployment**: A button to visit your live site
- **Deployment URL**: Your unique Cloudflare Pages URL

**Your site is now live!** Click **"View deployment"** to see it.

**Success Indicator**: Your site loads without errors at the `*.pages.dev` URL.

📸 **Screenshot reference**: Capture the success state and live deployment URL (Screenshot #4). Take another screenshot of the deployment log output if you need to share build details (Screenshot #9).

### 6.4 If Deployment Fails

If you see a red error message:
1. Click on the deployment to view the full build log
2. Look for error messages (usually in red text)
3. Refer to the [Troubleshooting section](#troubleshooting-common-issues) below

---

## Step 7: Configure Custom Domain (Optional)

If you have your own domain name (like `www.mysite.com`), you can connect it to your Cloudflare Pages site.

### 7.1 Prerequisites for Custom Domain

- You own a domain name
- You can access your domain registrar's DNS settings (where you bought the domain)

### 7.2 Add Custom Domain to Cloudflare Pages

1. In your Cloudflare Pages project, go to the **"Custom domains"** tab
2. Click **"Set up a custom domain"**
3. Enter your domain name (e.g., `mysite.com` or `www.mysite.com`)
4. Click **"Continue"**
5. Cloudflare will show you DNS records that need to be added

### 7.3 Add DNS Records

You have two options:

**Option A: Use Cloudflare as Your DNS Provider (Recommended)**

1. Transfer your domain's nameservers to Cloudflare
2. Cloudflare will automatically configure all DNS records
3. This gives you full benefits of Cloudflare's network

**Option B: Add DNS Records at Your Current Registrar**

1. Cloudflare will show you a CNAME record to add
2. Log in to your domain registrar (GoDaddy, Namecheap, etc.)
3. Find the DNS settings or DNS management section
4. Add a new CNAME record:
   - **Name/Host**: `www` (or `@` for root domain)
   - **Value/Points to**: Your Cloudflare Pages URL (e.g., `my-awesome-app.pages.dev`)
   - **TTL**: 3600 (or "Automatic")
5. Save the DNS record

### 7.4 Wait for DNS Propagation

- DNS changes can take 1-48 hours to propagate worldwide
- Usually, it takes 15 minutes to 2 hours
- You can check status at: https://dnschecker.org

### 7.5 Verify Custom Domain

1. Go back to your Cloudflare Pages project
2. In the **"Custom domains"** tab, you should see your domain
3. Status will change from "Pending" to "Active" when ready

**Success Indicator**: Your site loads at your custom domain with a green padlock (HTTPS).

📸 **Screenshot reference**: Capture your domain registrar's DNS settings page showing the CNAME record (Screenshot #8).

---

## Step 8: SSL/HTTPS Setup

Good news! Cloudflare automatically provides SSL/HTTPS for your site at no extra cost.

### 8.1 Automatic SSL Certificate

When you deploy to Cloudflare Pages:
- SSL certificates are automatically generated
- HTTPS is enabled by default
- Certificates are automatically renewed before expiration
- **No action required from you!**

### 8.2 Verify HTTPS is Working

1. Visit your site at `https://your-site.pages.dev`
2. Look for a padlock icon 🔒 in your browser's address bar
3. Click the padlock to view certificate details

**Success Indicator**: Your site loads with `https://` and shows a valid SSL certificate.

📸 **Screenshot reference**: Capture the browser padlock icon and certificate details (Screenshot #5).

### 8.3 Force HTTPS (Redirect HTTP to HTTPS)

This is automatically enabled on Cloudflare Pages. All HTTP requests are automatically redirected to HTTPS.

To verify:
1. Try visiting `http://your-site.pages.dev` (without the 's')
2. You should be automatically redirected to `https://your-site.pages.dev`

---

## Troubleshooting Common Issues

### Issue 1: Build Fails with "Command not found: next"

**Error Message**:
```
Error: Command not found: next
```

**Solution**:
1. Make sure `next` is in your `dependencies` (not `devDependencies`) in `package.json`:
```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0"
  }
}
```
2. Commit and push the changes

### Issue 2: Build Fails with "error - Invalid next.config.js options detected"

**Error Message**:
```
Error: Invalid next.config.js options detected
```

**Solution**:
1. Check your `next.config.js` syntax
2. Make sure you're using the correct format:
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
```

### Issue 3: Page Shows 404 After Deployment

**Problem**: Your site deploys successfully but shows a 404 error when visited.

**Solution**:
1. Check that your build output directory is correctly set to `out`
2. Verify that the `out` directory contains an `index.html` file after building
3. Make sure you have a `pages/index.js` or `app/page.js` file in your project

### Issue 4: Images Not Loading

**Problem**: Your images are broken or not displaying.

**Solution**:
1. Make sure you have `images.unoptimized: true` in your `next.config.js`
2. Use relative paths for images: `/images/photo.jpg` instead of `./images/photo.jpg`
3. Ensure images are in the `public` directory

### Issue 5: Environment Variables Not Working

**Problem**: Your app can't access environment variables.

**Solution**:
1. Make sure client-side variables start with `NEXT_PUBLIC_`
2. Re-deploy after adding environment variables:
   - Go to **Deployments** tab
   - Click **"Retry deployment"** on the latest deployment
3. Remember: Only `NEXT_PUBLIC_` variables work with static exports

### Issue 6: Build Takes Too Long or Times Out

**Problem**: Build process exceeds time limits.

**Solution**:
1. Optimize your dependencies:
```bash
npm prune
npm dedupe
```
2. Consider removing large unused packages
3. Check for circular dependencies in your code

### Issue 7: "Error: Image Optimization using Next.js' default loader is not compatible with `output: 'export'`"

**Solution**:
Add `images.unoptimized: true` to your `next.config.js`:
```javascript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}
```

### Issue 8: Dynamic Routes Not Working

**Problem**: Pages with dynamic routes (like `[id].js`) show 404 errors.

**Solution**:
1. For static export, you must use `generateStaticParams` (App Router) or `getStaticPaths` (Pages Router)
2. Example for Pages Router:
```javascript
export async function getStaticPaths() {
  return {
    paths: [
      { params: { id: '1' } },
      { params: { id: '2' } },
    ],
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  return {
    props: {
      id: params.id,
    },
  }
}
```

### Still Having Issues?

1. **Check the build logs**: The error message usually points to the problem
2. **Search Cloudflare Community**: https://community.cloudflare.com/
3. **Cloudflare Pages Documentation**: https://developers.cloudflare.com/pages/
4. **Next.js Static Export Docs**: https://nextjs.org/docs/app/building-your-application/deploying/static-exports

---

## Cloudflare Pages vs Vercel

Both platforms are excellent for deploying Next.js applications. Here's how they compare:

### Cloudflare Pages Advantages

| Feature | Cloudflare Pages | Vercel |
|---------|-----------------|--------|
| **Bandwidth** | Unlimited free bandwidth | 100 GB/month on free tier |
| **Build Minutes** | 500/month free | 100/month free |
| **Global CDN** | 300+ locations worldwide | Fast, but fewer locations |
| **Performance in China** | Better connectivity | Can be slower |
| **DDoS Protection** | Enterprise-grade, included | Standard protection |
| **Pricing** | Free for unlimited sites | Free for hobby projects |
| **Custom Domains** | Unlimited | 1 on free tier |

### When to Choose Cloudflare Pages

- You expect high traffic and need unlimited bandwidth
- Your audience is global, especially in Asia-Pacific
- You want built-in security features
- You're deploying multiple projects
- You need more build minutes

### When to Choose Vercel

- You're using advanced Next.js features (Server-Side Rendering, API Routes)
- You want the best integration with Next.js (made by the same company)
- You need edge functions and middleware
- You want zero-config deployments
- You prefer more Next.js-specific optimization

### The Bottom Line

- **Cloudflare Pages**: Best for static sites, better CDN, unlimited bandwidth
- **Vercel**: Best for full-featured Next.js apps with SSR and API routes

For static exports (what we configured in this guide), Cloudflare Pages is often the better choice due to unlimited bandwidth and better global performance.

---

## Automatic Deployments

### How It Works

Once you've connected your GitHub repository:
1. Every time you push code to your production branch, Cloudflare automatically builds and deploys
2. Preview deployments are created for pull requests
3. You can see all deployments in the **Deployments** tab

### Preview Deployments

When you create a pull request on GitHub:
1. Cloudflare automatically creates a preview deployment
2. A unique URL is generated for testing (e.g., `abc123.my-awesome-app.pages.dev`)
3. Comments are added to your GitHub pull request with the preview link
4. Perfect for testing changes before merging to production!

### Rolling Back Deployments

If something goes wrong with a deployment:
1. Go to the **Deployments** tab in Cloudflare Pages
2. Find a previous successful deployment
3. Click the three dots menu (⋯) next to it
4. Select **"Rollback to this deployment"**
5. Your site will instantly revert to that version

---

## Next Steps

After successfully deploying your site:

1. **Set up a custom domain** (if you haven't already)
2. **Enable Web Analytics** in Cloudflare to track visitors
3. **Configure redirects** if needed (create a `_redirects` file)
4. **Add security headers** in your Pages settings
5. **Monitor your deployments** in the Cloudflare dashboard
6. **Share your site** with the world! 🎉

---

## Additional Resources

- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Next.js Static Export Guide](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [Cloudflare Community Forum](https://community.cloudflare.com/)
- [Next.js Examples](https://github.com/vercel/next.js/tree/canary/examples)

---

## Conclusion

Congratulations! 🎉 You've successfully deployed your Next.js application to Cloudflare Pages. Your site is now:

- ✅ Live on the internet with a `*.pages.dev` URL
- ✅ Secured with automatic HTTPS/SSL
- ✅ Distributed across Cloudflare's global CDN
- ✅ Automatically deployed when you push to GitHub
- ✅ Protected with enterprise-grade DDoS protection

Enjoy your blazing-fast, globally distributed website!

---

*Last updated: October 2024*
