#!/usr/bin/env node
/* ============================================================
   Production Deployment Script for Airawat Website
   Usage: node deploy.js [--skip-env-check] [--skip-build]
   ============================================================ */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = __dirname;

// Load .env file if present (for local development)
function loadEnvFile() {
  const envPath = path.join(ROOT, '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split(/\r?\n/).forEach(line => {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (match && process.env[match[1]] === undefined) {
        let value = match[2].replace(/^['"]|['"]$/g, '');
        process.env[match[1]] = value;
      }
    });
  }
}

loadEnvFile();
const REQUIRED_ENV_VARS = [
  'ERPNEXT_BASE_URL',
  'ERPNEXT_API_KEY',
  'ERPNEXT_API_SECRET',
  'RECAPTCHA_SITE_KEY'
];

const OPTIONAL_ENV_VARS = [
  'SITE_URL',
  'FILES_BASE_URL',
  'ERPNEXT_POST_LOGIN_URL',
  'CONTACT_WEBHOOK_URL',
  'RESEND_API_KEY',
  'CONTACT_FROM_EMAIL',
  'CONTACT_TO_EMAIL',
  'RECAPTCHA_PROJECT_ID',
  'GOOGLE_CLOUD_CREDENTIALS',
  'PLATFORM_VIDEO_URL',
  'PROPERTY_TAX_VIDEO_URL',
  'GOOGLE_ANALYTICS_ID'
];

function log(message, type = 'info') {
  const timestamp = new Date().toISOString();
  const prefix = {
    info: '✓',
    warn: '⚠',
    error: '✗',
    success: '★'
  }[type] || '•';
  console.log(`[${timestamp}] ${prefix} ${message}`);
}

function checkEnvironmentVariables() {
  log('Checking environment variables...', 'info');
  
  const missing = [];
  const present = [];
  
  for (const varName of REQUIRED_ENV_VARS) {
    if (!process.env[varName]) {
      missing.push(varName);
    } else {
      present.push(varName);
    }
  }
  
  if (missing.length > 0) {
    log(`Missing required environment variables: ${missing.join(', ')}`, 'error');
    log('Please set these in your .env file or deployment platform (Vercel/Netlify)', 'error');
    return false;
  }
  
  log(`All required environment variables present: ${present.join(', ')}`, 'success');
  
  // Check optional variables
  const missingOptional = OPTIONAL_ENV_VARS.filter(v => !process.env[v]);
  if (missingOptional.length > 0) {
    log(`Optional variables not set (will use defaults): ${missingOptional.join(', ')}`, 'warn');
  }
  
  return true;
}

function checkGitStatus() {
  log('Checking git status...', 'info');
  
  try {
    const status = execSync('git status --porcelain', { encoding: 'utf8' });
    if (status.trim()) {
      log('Uncommitted changes detected:', 'warn');
      log(status.trim(), 'warn');
      log('Consider committing changes before deployment', 'warn');
      return false;
    }
    log('Git working directory clean', 'success');
    return true;
  } catch (error) {
    log('Not a git repository or git not available', 'warn');
    return true; // Not a blocker
  }
}

function checkNodeVersion() {
  log('Checking Node.js version...', 'info');
  
  const nodeVersion = process.version;
  const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
  
  if (majorVersion < 16) {
    log(`Node.js version ${nodeVersion} is too old. Required: >=16`, 'error');
    return false;
  }
  
  log(`Node.js version ${nodeVersion} OK`, 'success');
  return true;
}

function checkApiFiles() {
  log('Checking API files...', 'info');
  
  const apiDir = path.join(ROOT, 'api');
  if (!fs.existsSync(apiDir)) {
    log('API directory not found', 'error');
    return false;
  }
  
  const requiredApiFiles = [
    'job-apply.js',
    'contact.js',
    'auth/login.js',
    'jobs.js',
    'tenders.js',
    '_erpnext.js',
    '_rate-limit.js'
  ];
  
  const missing = [];
  for (const file of requiredApiFiles) {
    const filePath = path.join(apiDir, file);
    if (!fs.existsSync(filePath)) {
      missing.push(file);
    }
  }
  
  if (missing.length > 0) {
    log(`Missing API files: ${missing.join(', ')}`, 'error');
    return false;
  }
  
  log('All required API files present', 'success');
  return true;
}

function checkBuildOutput() {
  log('Checking build output...', 'info');
  
  const distDir = path.join(ROOT, 'dist');
  if (!fs.existsSync(distDir)) {
    log('dist/ directory not found. Build will be required.', 'warn');
    return false;
  }
  
  const indexHtml = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtml)) {
    log('dist/index.html not found. Build will be required.', 'warn');
    return false;
  }
  
  log('Build output exists', 'success');
  return true;
}

function runBuild() {
  log('Running build...', 'info');
  
  try {
    execSync('node build.js', { cwd: ROOT, stdio: 'inherit' });
    log('Build completed successfully', 'success');
    return true;
  } catch (error) {
    log('Build failed', 'error');
    return false;
  }
}

function deployToVercel() {
  log('Deploying to Vercel...', 'info');

  try {
    // Check if Vercel CLI is installed
    execSync('vercel --version', { stdio: 'pipe' });
  } catch (error) {
    log('Vercel CLI not found. Using npx instead...', 'warn');
    try {
      execSync('npx vercel@latest --prod', { cwd: ROOT, stdio: 'inherit' });
      log('Deployment to Vercel completed via npx', 'success');
      return true;
    } catch (npxError) {
      log('npx deployment failed', 'error');
      log('Please install Vercel CLI manually:', 'error');
      log('  Option 1: npm install -g vercel (requires Node 20+)', 'error');
      log('  Option 2: Deploy via Vercel dashboard: https://vercel.com/new', 'error');
      log('', 'info');
      log('Build completed successfully. You can deploy manually using one of the options above.', 'info');
      return false;
    }
  }

  try {
    execSync('vercel --prod', { cwd: ROOT, stdio: 'inherit' });
    log('Deployment to Vercel completed', 'success');
    return true;
  } catch (error) {
    log('Vercel deployment failed', 'error');
    return false;
  }
}

function deployToLocal() {
  log('Preparing for local deployment...', 'info');
  log('Build completed successfully. The dist/ folder is ready for local deployment.', 'success');
  log('', 'info');
  log('To run locally, use one of these methods:', 'info');
  log('  1. Simple HTTP server: npx serve dist -p 3000', 'info');
  log('  2. Node.js server with API support: npm run server', 'info');
  log('  3. Nginx/Apache: Point document root to dist/', 'info');
  log('', 'info');
  log('Note: API endpoints (/api/*) require a Node.js server to function.', 'info');
  log('Use the built-in server for full functionality including API routes.', 'info');
  return true;
}

function deployToNetlify() {
  log('Deploying to Netlify...', 'info');
  
  try {
    // Check if Netlify CLI is installed
    execSync('netlify --version', { stdio: 'pipe' });
  } catch (error) {
    log('Netlify CLI not found. Installing...', 'warn');
    try {
      execSync('npm install -g netlify-cli', { stdio: 'inherit' });
    } catch (installError) {
      log('Failed to install Netlify CLI', 'error');
      log('Please install manually: npm install -g netlify-cli', 'error');
      return false;
    }
  }
  
  try {
    execSync('netlify deploy --prod', { cwd: ROOT, stdio: 'inherit' });
    log('Deployment to Netlify completed', 'success');
    return true;
  } catch (error) {
    log('Netlify deployment failed', 'error');
    return false;
  }
}

function main() {
  const args = process.argv.slice(2);
  const skipEnvCheck = args.includes('--skip-env-check');
  const skipBuild = args.includes('--skip-build');
  const platform = args.find(a => a.startsWith('--platform='))?.split('=')[1] || 'vercel';
  
  log('=== Airawat Website Production Deployment ===', 'info');
  log(`Platform: ${platform}`, 'info');
  
  // Pre-flight checks
  if (!checkNodeVersion()) {
    process.exit(1);
  }
  
  if (!checkApiFiles()) {
    process.exit(1);
  }
  
  if (!skipEnvCheck && !checkEnvironmentVariables()) {
    process.exit(1);
  }
  
  if (!skipBuild) {
    if (!runBuild()) {
      process.exit(1);
    }
  } else {
    if (!checkBuildOutput()) {
      log('Build skipped but no build output found. Please run build first.', 'error');
      process.exit(1);
    }
  }
  
  // Deploy
  if (platform === 'vercel') {
    if (!deployToVercel()) {
      process.exit(1);
    }
  } else if (platform === 'netlify') {
    if (!deployToNetlify()) {
      process.exit(1);
    }
  } else if (platform === 'local') {
    if (!deployToLocal()) {
      process.exit(1);
    }
  } else {
    log(`Unknown platform: ${platform}. Use 'vercel', 'netlify', or 'local'`, 'error');
    process.exit(1);
  }
  
  log('=== Deployment Complete ===', 'success');
  log('Next steps:', 'info');
  log('1. Verify the deployment at the provided URL', 'info');
  log('2. Test API endpoints (/api/contact, /api/job-apply, /api/auth/login)', 'info');
  log('3. Check that environment variables are correctly set in production', 'info');
}

if (require.main === module) {
  main();
}

module.exports = { checkEnvironmentVariables, runBuild };
