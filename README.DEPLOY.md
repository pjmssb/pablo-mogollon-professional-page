# Deployment Guide for pablomogollon.tech

This guide provides instructions for deploying the Fractional CTO website to GitHub Pages with a custom domain.

## Table of Contents
1. [Setting Up Build Process to Copy to Production](#setting-up-build-process-to-copy-to-production)
2. [Using the Production Folder as GitHub Pages Repository](#using-the-production-folder-as-github-pages-repository)
3. [Setting Up Custom Domain with Namecheap](#setting-up-custom-domain-with-namecheap)
4. [Adding www Subdomain](#adding-www-subdomain)

## Setting Up Build Process to Copy to Production

To automatically copy the built files from the `dist` folder to the production folder after running `npm run build`, you can modify the `package.json` file in your project. Follow these steps:

### Method 1: Using cross-env and npm scripts

1. Install the necessary packages:
   ```bash
   npm install --save-dev cross-env fs-extra
   ```

2. Modify the `scripts` section in your `package.json`:
   ```json
   "scripts": {
     "dev": "vite",
     "build": "vite build && node scripts/copy-to-prod.js",
     "build:dev": "vite build --mode development",
     "lint": "eslint .",
     "preview": "vite preview"
   }
   ```

3. Create a `scripts` folder in your dev directory:
   ```bash
   mkdir scripts
   ```

4. Create a file named `copy-to-prod.js` in the scripts folder:
   ```javascript
   const fs = require('fs-extra');
   const path = require('path');

   const sourceDir = path.join(__dirname, '../dist');
   const targetDir = path.join(__dirname, '../../prod');

   // Ensure the target directory exists
   fs.ensureDirSync(targetDir);

   // Clear the target directory first
   fs.emptyDirSync(targetDir);

   // Copy all files from dist to prod
   fs.copySync(sourceDir, targetDir);

   console.log('Successfully copied dist contents to prod folder!');
   ```

### Method 2: Using package.json scripts only (Windows-specific)

If you don't want to add dependencies, you can use native Windows commands:

1. Modify the `scripts` section in `package.json`:
   ```json
   "scripts": {
     "dev": "vite",
     "build": "vite build && npm run copy-to-prod",
     "build:dev": "vite build --mode development",
     "copy-to-prod": "if not exist \"..\\prod\" mkdir \"..\\prod\" && xcopy /E /Y /I dist \"..\\prod\"",
     "lint": "eslint .",
     "preview": "vite preview"
   }
   ```

## Using the Production Folder as GitHub Pages Repository

To use the `prod` folder as your GitHub Pages repository, you'll need to set it up as a separate Git repository:

1. Initialize a new Git repository in the prod folder:
   ```bash
   cd C:\Users\pjmss\Documents\PM_CTO-Proyectos\fractional-cto-website\prod
   git init
   ```

2. Create a `.gitignore` file in the prod folder:
   ```bash
   echo node_modules > .gitignore
   echo .DS_Store >> .gitignore
   ```

3. Create a GitHub repository on GitHub.com (name it `yourusername.github.io`, where `yourusername` is your GitHub username).

4. Connect your local repository to the GitHub repository:
   ```bash
   git remote add origin https://github.com/yourusername/yourusername.github.io.git
   ```

5. Add all files, commit, and push to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git push -u origin main
   ```

6. Configure GitHub Pages in the repository settings:
   - Go to your GitHub repository
   - Navigate to Settings > Pages
   - Under "Source", select "Deploy from a branch"
   - Select the "main" branch and "/" (root) folder
   - Click "Save"

## Setting Up Custom Domain with Namecheap

To set up your Namecheap domain `pablomogollon.tech` with GitHub Pages:

1. Add a `CNAME` file to your production repository:
   ```bash
   echo pablomogollon.tech > CNAME
   git add CNAME
   git commit -m "Add CNAME file for custom domain"
   git push
   ```

2. Configure DNS settings in your Namecheap account:
   - Log in to your Namecheap account
   - Go to "Domain List" and click "Manage" next to `pablomogollon.tech`
   - Navigate to the "Advanced DNS" tab
   - Remove any existing A records and CNAME records
   - Add the following A records that point to GitHub Pages IP addresses:
     ```
     Type: A, Host: @, Value: 185.199.108.153, TTL: Automatic
     Type: A, Host: @, Value: 185.199.109.153, TTL: Automatic
     Type: A, Host: @, Value: 185.199.110.153, TTL: Automatic
     Type: A, Host: @, Value: 185.199.111.153, TTL: Automatic
     ```

3. Verify your custom domain in GitHub:
   - Go to your GitHub repository settings
   - Navigate to Pages
   - Under "Custom domain", enter `pablomogollon.tech`
   - Check "Enforce HTTPS" (may take up to 24 hours to be available)
   - Click "Save"

## Adding www Subdomain

To add `www.pablomogollon.tech` as an alias for your GitHub Pages site:

1. Add a CNAME record in your Namecheap DNS settings:
   - Go to "Domain List" and click "Manage" next to `pablomogollon.tech`
   - Navigate to the "Advanced DNS" tab
   - Add a CNAME record:
     ```
     Type: CNAME, Host: www, Value: yourusername.github.io, TTL: Automatic
     ```

2. Your GitHub Pages custom domain configuration (the CNAME file) will handle both `pablomogollon.tech` and `www.pablomogollon.tech`.

## Verifying Your Setup

After completing these steps:

1. Wait for DNS propagation (can take up to 48 hours, but often completes within a few hours)
2. Verify your site is accessible at both:
   - `https://pablomogollon.tech`
   - `https://www.pablomogollon.tech`

## Troubleshooting

If you encounter issues:

- **DNS issues**: Use tools like [DNS Checker](https://dnschecker.org/) to verify your DNS settings have propagated
- **GitHub Pages not working**: Check your repository settings and ensure the CNAME file is in the root directory
- **HTTPS not working**: It can take up to 24 hours for GitHub to provision an SSL certificate for your custom domain

## Maintenance

When you make updates to your website:

1. Run the build process in your dev folder: `npm run build`
2. The script will automatically copy the changes to the prod folder
3. Push the changes from the prod folder:
   ```bash
   cd C:\Users\pjmss\Documents\PM_CTO-Proyectos\fractional-cto-website\prod
   git add .
   git commit -m "Update website"
   git push
   ```

GitHub Pages will automatically deploy your updates.
