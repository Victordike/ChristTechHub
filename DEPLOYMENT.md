# InfinityFree Deployment Guide

## Prerequisites
1. Install Node.js and npm on your local machine
2. Install cross-env: `npm install --save-dev cross-env`

## Build Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Build for Production
```bash
npm run build-production
```

This will create a `dist` folder with all production files.

## Deployment to InfinityFree

### 1. Upload Files
- Upload ALL contents from the `dist` folder to your InfinityFree `htdocs` folder
- Make sure to upload the `.htaccess` file (it's hidden, enable "Show hidden files")

### 2. File Structure on Server
```
htdocs/
├── .htaccess
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [other assets]
└── vite.svg
```

### 3. Important Notes for InfinityFree

#### .htaccess Configuration
The `.htaccess` file is crucial for React Router to work. It redirects all requests to index.html.

#### Base Path
The app is configured with `base: "./"` in vite.config.ts, which ensures assets load correctly on InfinityFree.

#### No Server-Side Code
This is a pure client-side React app - no backend server required. Perfect for InfinityFree.

#### Demo Credentials
- Username: `admin`
- Password: `admin123`

## Troubleshooting

### Issue: Blank page after deployment
- Check browser console for errors
- Verify all files from `dist` folder were uploaded
- Ensure `.htaccess` file is present

### Issue: 404 errors on page refresh
- Verify `.htaccess` file is uploaded and contains the rewrite rules
- Check that mod_rewrite is enabled (usually enabled by default on InfinityFree)

### Issue: Assets not loading
- Verify the `base: "./"` setting in vite.config.ts
- Check that all files in the `assets` folder were uploaded

## Build Command Explanation

```bash
npm run build-production
```

This command:
1. Sets NODE_ENV to "production"
2. Sets VITE_TEMPO to "false" (excludes development tools)
3. Compiles TypeScript
4. Bundles and minifies all code
5. Outputs to `dist` folder

## File Size Optimization

The build process automatically:
- Minifies JavaScript and CSS
- Removes development code
- Tree-shakes unused code
- Compresses assets

## Post-Deployment Checklist

- [ ] All files uploaded from `dist` folder
- [ ] `.htaccess` file is present
- [ ] Home page loads correctly
- [ ] Navigation works (Products, About, Services, Contact)
- [ ] Admin login accessible at `/admin/login`
- [ ] Admin dashboard works after login
- [ ] All images and assets load properly
