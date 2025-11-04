# 🚀 Website Deployment Guide

This guide will walk you through deploying your Watts Unknown website to the internet. Choose the method that works best for you!

---

## ⭐ Method 1: Netlify (Easiest & Recommended)

**Best for:** Quick deployment, free SSL, custom domains, automatic updates

### Steps:

1. **Go to Netlify**
   - Visit: https://www.netlify.com
   - Sign up for free (use email or GitHub)

2. **Deploy Your Site**
   - **Option A: Drag & Drop**
     - Log into Netlify
     - Drag your entire `watts-unknown-website` folder onto the Netlify dashboard
     - Wait for deployment (takes ~30 seconds)
     - Done! You'll get a URL like `https://random-name-123.netlify.app`

   - **Option B: Git Integration** (for automatic updates)
     - Create a GitHub repository (see Method 2 below)
     - In Netlify, click "Add new site" → "Import an existing project"
     - Connect to GitHub and select your repository
     - Netlify will auto-deploy every time you push changes

3. **Custom Domain** (Optional)
   - In Netlify dashboard → Site settings → Domain management
   - Add your custom domain (e.g., `wattsunknown.com`)
   - Follow instructions to update DNS settings

**Pros:**
- ✅ Free forever
- ✅ Free SSL certificate
- ✅ Super easy drag-and-drop
- ✅ Automatic HTTPS
- ✅ Fast global CDN

---

## ⭐ Method 2: GitHub Pages (Free & Easy)

**Best for:** If you're already using GitHub or want version control

### Steps:

1. **Create GitHub Account**
   - Go to: https://github.com
   - Sign up (free)

2. **Create Repository**
   - Click "New repository"
   - Name it: `watts-unknown-website` (or any name)
   - Make it **Public** (required for free GitHub Pages)
   - Don't initialize with README
   - Click "Create repository"

3. **Upload Your Files**
   
   **Option A: Using GitHub Website**
   - In your new repository, click "uploading an existing file"
   - Drag all your files from `watts-unknown-website` folder
   - Click "Commit changes"

   **Option B: Using Git Command Line** (if you have Git installed)
   ```bash
   cd /Volumes/T7/2025/watts-unknown-website
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/watts-unknown-website.git
   git push -u origin main
   ```

4. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click **Settings** tab
   - Scroll to **Pages** section
   - Under "Source", select **main branch** (or **master** if that's your branch)
   - Click **Save**
   - Your site will be live at: `https://YOUR_USERNAME.github.io/watts-unknown-website`

5. **Custom Domain** (Optional)
   - In Pages settings, add your custom domain
   - Follow GitHub's DNS instructions

**Pros:**
- ✅ Free forever
- ✅ Version control built-in
- ✅ Easy updates (just push changes)
- ✅ Free SSL

**Note:** GitHub Pages URLs are public, so your repository will be visible to everyone.

---

## ⭐ Method 3: Vercel (Developer-Friendly)

**Best for:** Modern deployment, great performance, easy Git integration

### Steps:

1. **Go to Vercel**
   - Visit: https://vercel.com
   - Sign up with GitHub (easiest)

2. **Deploy**
   - Click "Add New Project"
   - Import your GitHub repository (or drag & drop)
   - Click "Deploy"
   - Done! You'll get a URL like `watts-unknown-website.vercel.app`

**Pros:**
- ✅ Free tier
- ✅ Automatic deployments from Git
- ✅ Very fast
- ✅ Free SSL

---

## ⭐ Method 4: Traditional Web Hosting (FTP)

**Best for:** If you already have web hosting

### Steps:

1. **Get FTP Credentials**
   - From your hosting provider, get:
     - FTP server address (e.g., `ftp.yourdomain.com`)
     - FTP username
     - FTP password
     - Upload directory (usually `public_html` or `www`)

2. **Upload Files**
   - Use an FTP client like:
     - **FileZilla** (free): https://filezilla-project.org
     - **Cyberduck** (free): https://cyberduck.io
     - Or your hosting provider's file manager

3. **Upload All Files**
   - Connect via FTP
   - Navigate to your web root directory
   - Upload ALL files from `watts-unknown-website` folder
   - Keep the folder structure intact

4. **Test**
   - Visit your domain
   - Make sure `index.html` is in the root directory

---

## 📋 Pre-Deployment Checklist

Before deploying, make sure:

- [ ] All images are in the `assets/` folder
- [ ] `interviews.json` is in the `data/` folder
- [ ] All links work (test locally first)
- [ ] Social media links are correct
- [ ] RSS feed URL is correct
- [ ] Patreon link is correct

---

## 🎯 Quick Comparison

| Method | Difficulty | Cost | Custom Domain | Auto-Updates |
|--------|-----------|------|---------------|--------------|
| **Netlify** | ⭐ Easy | Free | ✅ Yes | ✅ Yes (with Git) |
| **GitHub Pages** | ⭐⭐ Medium | Free | ✅ Yes | ✅ Yes |
| **Vercel** | ⭐ Easy | Free | ✅ Yes | ✅ Yes (with Git) |
| **FTP Hosting** | ⭐⭐⭐ Medium | Varies | ✅ Yes | ❌ Manual |

---

## 🚀 Recommended: Netlify Drag & Drop

**Fastest way to go live in 2 minutes:**

1. Go to https://app.netlify.com
2. Sign up (free)
3. Drag your `watts-unknown-website` folder onto the page
4. Wait 30 seconds
5. Share your URL!

---

## 🔧 Troubleshooting

### Maps not showing?
- Make sure you're using HTTPS (all modern hosts provide this)
- Check browser console for errors

### JSON file not loading?
- Make sure `data/interviews.json` is uploaded
- Check file paths are correct (case-sensitive)

### Images not showing?
- Verify all files in `assets/` folder are uploaded
- Check file paths in HTML

### 404 errors?
- Make sure `index.html` is in the root directory
- Check that all file paths are relative (not absolute)

---

## 📝 After Deployment

1. **Test Everything**
   - Visit all pages
   - Test language toggle
   - Check maps load
   - Verify all links work

2. **Set Up Analytics** (Optional)
   - Google Analytics
   - Plausible Analytics
   - Add tracking code to `index.html`

3. **Share Your URL!**
   - Update social media profiles
   - Add to podcast descriptions
   - Share with your community

---

## 💡 Pro Tips

- **Automatic Updates:** Connect Netlify/Vercel to GitHub for automatic deployments
- **Custom Domain:** Most hosts provide free SSL certificates
- **Backup:** Keep a local copy of your files
- **Version Control:** Use Git even if just for backups

---

**Need help?** Check the README.md or QUICK_GUIDE.md for content updates after deployment!

