# Deployment Guide

This guide covers deploying the Airawat Research Foundation website to production.

## Prerequisites

- Node.js >= 16
- Git (for version control)
- Vercel CLI or Netlify CLI (depending on platform)
- Environment variables configured

## Environment Variables

Before deploying, ensure these environment variables are set in your deployment platform:

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `ERPNEXT_BASE_URL` | ERPNext instance URL | `https://airawat.org` |
| `ERPNEXT_API_KEY` | ERPNext API key | `your_api_key` |
| `ERPNEXT_API_SECRET` | ERPNext API secret | `your_api_secret` |
| `RECAPTCHA_SECRET_KEY` | Google reCAPTCHA secret key | `your_recaptcha_secret` |

### Optional Variables (with defaults)

| Variable | Description | Default |
|----------|-------------|---------|
| `SITE_URL` | Public site URL | `https://airawat.org` |
| `FILES_BASE_URL` | Files base URL | `https://airawat.org/files` |
| `ERPNEXT_POST_LOGIN_URL` | Post-login redirect URL | `https://airawat.org/app` |
| `CONTACT_WEBHOOK_URL` | Custom webhook for contact form | - |
| `RESEND_API_KEY` | Resend API key for email fallback | - |
| `CONTACT_FROM_EMAIL` | From email for contact form | `onboarding@resend.dev` |
| `CONTACT_TO_EMAIL` | To email for contact form | `office@airawat.org` |
| `RECAPTCHA_SITE_KEY` | reCAPTCHA site key (frontend) | `6LeIxAcT...` |
| `PLATFORM_VIDEO_URL` | Platform demo video URL | - |
| `PROPERTY_TAX_VIDEO_URL` | Property tax demo video URL | - |
| `GOOGLE_ANALYTICS_ID` | Google Analytics tracking ID | - |

## Deployment Methods

### Method 1: Local Deployment (Your Own Server)

Deploy to your own server with full API support using the built-in Node.js server.

```bash
# Build and prepare for local deployment
npm run deploy:local

# Start the server (after build)
npm run server

# Start server on custom port
npm run server 8080
```

The local deployment script:
- Validates environment variables
- Builds the project to `dist/`
- Provides instructions for running the server

The built-in server (`server.js`) provides:
- Static file serving from `dist/`
- API route handling (`/api/*`)
- Security headers
- Proper MIME types
- SPA routing support

#### Production Setup with PM2

For production, use PM2 to keep the server running:

```bash
# Install PM2
npm install -g pm2

# Start the server
pm2 start server.js --name airawat-website

# Start with custom port
pm2 start server.js --name airawat-website -- 80

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

#### Nginx Reverse Proxy (Recommended for Production)

Configure Nginx as a reverse proxy:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### Apache Configuration

For Apache, use a reverse proxy:

```apache
<VirtualHost *:80>
    ServerName your-domain.com
    ProxyPreserveHost On
    ProxyRequests Off
    ProxyPass / http://localhost:3000/
    ProxyPassReverse / http://localhost:3000/
</VirtualHost>
```

### Method 2: Using the Deployment Script (Cloud Platforms)

The project includes an automated deployment script for cloud platforms.

```bash
# Deploy to Vercel (default)
npm run deploy

# Deploy to Vercel explicitly
npm run deploy:vercel

# Deploy to Netlify
npm run deploy:netlify

# Skip build step (if dist/ already exists)
npm run deploy:skip-build

# Skip environment variable check
node deploy.js --skip-env-check
```

The script performs the following checks:
- Node.js version validation (>= 16)
- API file existence check
- Environment variable validation
- Git status check (warns if uncommitted changes)
- Build execution
- Platform deployment

### Method 2: Manual Deployment to Vercel

#### First-Time Setup

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel --prod
```

4. Follow the prompts to configure:
   - Project name
   - Build command: `npm run build`
   - Output directory: `dist`
   - Environment variables (set in Vercel dashboard)

#### Subsequent Deployments

```bash
# Build and deploy
npm run build
vercel --prod
```

### Method 3: Manual Deployment to Netlify

#### First-Time Setup

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Login to Netlify:
```bash
netlify login
```

3. Initialize site:
```bash
netlify init
```

4. Deploy:
```bash
npm run build
netlify deploy --prod
```

#### Configure Netlify

Create a `netlify.toml` file (optional):

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "SAMEORIGIN"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Method 4: CI/CD Deployment

#### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '16'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

#### Setting up Secrets in GitHub

1. Go to repository Settings → Secrets and variables → Actions
2. Add:
   - `VERCEL_TOKEN`: Your Vercel API token
   - `VERCEL_ORG_ID`: Your Vercel organization ID
   - `VERCEL_PROJECT_ID`: Your Vercel project ID

## Post-Deployment Checklist

After deployment, verify:

- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Contact form submits successfully (test with reCAPTCHA)
- [ ] Job application form accepts PDF/DOCX files only
- [ ] Employee login redirects to ERPNext
- [ ] Jobs and Tenders pages fetch live data from ERPNext
- [ ] Images and assets load correctly
- [ ] Security headers are present (check browser DevTools)
- [ ] No console errors
- [ ] Environment variables are working (check API responses)

## Security Considerations

### Rate Limiting

All API endpoints have rate limiting:
- `/api/job-apply`: 5 requests/minute per IP
- `/api/contact`: 10 requests/minute per IP
- `/api/auth/login`: 10 requests/minute per IP

### Security Headers

The following headers are configured in `vercel.json`:
- Strict-Transport-Security (HSTS)
- Content-Security-Policy
- Permissions-Policy
- X-Content-Type-Options
- Referrer-Policy
- X-Frame-Options
- SameSite cookies for API routes

### File Upload Validation

- Only PDF and DOCX files accepted for job applications
- Maximum file size: 2MB
- Magic bytes validation prevents file type spoofing

### reCAPTCHA

- Required for contact form and job application
- Prevents automated bot abuse
- Configure `RECAPTCHA_SECRET_KEY` in production

## Troubleshooting

### Build Fails

```bash
# Check Node.js version
node --version  # Should be >= 16

# Clean and rebuild
rm -rf dist/
npm run build
```

### Environment Variables Not Working

- Ensure variables are set in the deployment platform dashboard
- Variable names must match exactly (case-sensitive)
- Restart the deployment after adding variables
- Check platform logs for variable access errors

### API Endpoints Return 500 Errors

- Verify ERPNext credentials are correct
- Check ERPNext instance is accessible
- Review Vercel/Netlify function logs
- Ensure `ERPNEXT_API_KEY` and `ERPNEXT_API_SECRET` are set

### reCAPTCHA Verification Fails

- Verify `RECAPTCHA_SECRET_KEY` matches the site key
- Ensure the domain is whitelisted in reCAPTCHA admin console
- Check that the frontend is sending the token correctly

### Rate Limiting Too Aggressive

- Adjust limits in `api/_rate-limit.js`
- Different endpoints can have different limits
- Consider IP whitelisting for internal testing

## Monitoring

### Vercel

- View logs: Vercel Dashboard → Functions
- Monitor: Vercel Dashboard → Analytics
- Environment variables: Vercel Dashboard → Settings → Environment Variables

### Netlify

- View logs: Netlify Dashboard → Functions
- Monitor: Netlify Dashboard → Analytics
- Environment variables: Netlify Dashboard → Site settings → Environment variables

### Login Attempt Logging

Failed login attempts are logged to console with structured JSON:
```json
{
  "event": "login_failed",
  "timestamp": "2026-12-17T08:30:00.000Z",
  "email": "j***n@domain.com",
  "ip": "192.168.1.1",
  "reason": "authentication_failed"
}
```

Configure your deployment platform to forward logs to a monitoring service (e.g., Datadog, LogRocket).

## Rollback

### Vercel

```bash
# View deployment history
vercel list

# Rollback to previous deployment
vercel rollback [deployment-url]
```

### Netlify

```bash
# View deploy history
netlify deploys --list

# Rollback
netlify rollback [site-id] [deploy-id]
```

## Support

For deployment issues:
1. Check the troubleshooting section above
2. Review platform-specific documentation:
   - [Vercel Docs](https://vercel.com/docs)
   - [Netlify Docs](https://docs.netlify.com/)
3. Check the project README for general setup information
