# Deployment Guide for pablomogollon.tech

This guide provides instructions for deploying the Fractional CTO website to GitHub Pages with a custom domain.

## Table of Contents
1. [Building and Deploying](#building-and-deploying)
2. [Setting Up Custom Domain with Namecheap](#setting-up-custom-domain-with-namecheap)
3. [Verifying Your Setup](#verifying-your-setup)

## Building and Deploying

1. Build the project:
   ```bash
   npm run build
   ```

2. Navigate to the dist directory:
   ```bash
   cd dist
   ```

3. Initialize git repository (first time only):
   ```bash
   git init
  
4. Create CNAME file for custom domain:
   ```bash
   echo pablomogollon.tech > CNAME
   ```

5. Set up GitHub repository connection (first time only):
   ```bash
   git remote add origin https://github.com/pjmssb/pjmssb.github.io.gitcommit - "robot 
   ```

6. Deploy to GitHub Pages:
   ```bash
   git add .
   git commit -m "Update website content"
   git push -f origin main
   ```

## Setting Up Custom Domain with Namecheap

1. Configure DNS settings in your Namecheap account:
   - Log in to your Namecheap account
   - Go to "Domain List" and click "Manage" next to `pablomogollon.tech`
   - Navigate to the "Advanced DNS" tab
   - Add these A records:
     ```
     Type: A, Host: @, Value: 185.199.108.153, TTL: Automatic
     Type: A, Host: @, Value: 185.199.109.153, TTL: Automatic
     Type: A, Host: @, Value: 185.199.110.153, TTL: Automatic
     Type: A, Host: @, Value: 185.199.111.153, TTL: Automatic
     ```
   - Add CNAME record for www:
     ```
     Type: CNAME, Host: www, Value: pablomogollon.github.io, TTL: Automatic
     ```

2. Configure GitHub Pages:
   - Go to your GitHub repository settings
   - Navigate to Pages
   - Under "Custom domain", enter `pablomogollon.tech`
   - Enable "Enforce HTTPS"
   - Click "Save"

## Verifying Your Setup

After deployment:
1. Wait for DNS propagation (up to 48 hours)
2. Verify your site at:
   - `https://pablomogollon.tech`
   - `https://www.pablomogollon.tech`

## Quick Deploy Script

Create a deployment script `deploy.ps1`:

````powershell
// filepath: c:\Users\pjmss\Documents\PM_CTO-Proyectos\fractional-cto-website\dev\deploy.ps1
$ErrorActionPreference = "Stop"

# Build the project
Write-Host "Building project..."
npm run build

# Navigate to dist
Set-Location dist

# Ensure CNAME exists
"pablomogollon.tech" | Out-File -FilePath "CNAME" -NoNewline

# Git operations
git init
git add .
git commit -m "Update website content"
git remote add origin https://github.com/pablomogollon/pablomogollon.github.io.git 2>$null
if ($LASTEXITCODE -ne 0) {
    git remote set-url origin https://github.com/pablomogollon/pablomogollon.github.io.git
}
git push -f origin main

# Return to dev directory
Set-Location ..

Write-Host "Deployment completed!"