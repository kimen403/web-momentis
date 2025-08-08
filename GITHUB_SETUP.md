# GitHub Setup Guide

## GitHub Repository Setup

### 1. Repository Settings

1. **Branch Protection Rules**
   - Go to Settings > Branches
   - Add rule for `main` branch
   - Enable "Require pull request reviews before merging"
   - Enable "Require status checks to pass before merging"
   - Enable "Require branches to be up to date before merging"
   - Select "Code Quality" and "Deploy to Vercel" status checks

### 2. GitHub Secrets Configuration

Go to Settings > Secrets and Variables > Actions and add these secrets:

#### Required Secrets for Vercel Deployment:

```
VERCEL_TOKEN=your-vercel-token
VERCEL_ORG_ID=your-org-id
VERCEL_PROJECT_ID=your-project-id
```

#### How to get these values:

1. **VERCEL_TOKEN**:
   - Go to https://vercel.com/account/tokens
   - Create new token with appropriate scope
   - Copy the token value

2. **VERCEL_ORG_ID** and **VERCEL_PROJECT_ID**:
   - Install Vercel CLI: `npm i -g vercel`
   - Run `vercel link` in your project directory
   - Check `.vercel/project.json` file for the IDs

#### Optional Secrets for Email Configuration:

```
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@domain.com
SMTP_PASS=your-email-password
FROM_EMAIL=your-email@domain.com
TO_EMAIL=destination@domain.com
```

### 3. Environment Variables in Vercel

Configure these in Vercel Dashboard > Project > Settings > Environment Variables:

**Production Environment:**
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `FROM_EMAIL`
- `TO_EMAIL`
- `NEXT_PUBLIC_SITE_URL`
- `NODE_ENV=production`

**Preview Environment:**
- Same as production but with different values if needed

### 4. Automatic Deployment Workflow

The GitHub Actions will automatically:

1. **On Pull Request**:
   - Run code quality checks
   - Build the project
   - Deploy preview to Vercel
   - Comment with preview URL

2. **On Push to Main**:
   - Run all tests
   - Deploy to production on Vercel

### 5. Manual Deployment Commands

If you need to deploy manually:

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# Check deployment status
vercel ls

# View deployment logs
vercel logs [deployment-url]
```

### 6. Branch Strategy

**Main Branch** (`main`):
- Production-ready code
- Deploys automatically to production
- Protected branch with required reviews

**Feature Branches**:
- Create from `main`
- Name format: `feature/description` or `fix/description`
- Deploy preview automatically
- Merge via Pull Request

### 7. Development Workflow

1. **Create Feature Branch**:
   ```bash
   git checkout -b feature/new-component
   ```

2. **Make Changes and Test**:
   ```bash
   npm run dev
   npm run build
   npm run lint
   ```

3. **Commit and Push**:
   ```bash
   git add .
   git commit -m "feat: add new component"
   git push origin feature/new-component
   ```

4. **Create Pull Request**:
   - Go to GitHub repository
   - Click "New Pull Request"
   - Select your feature branch
   - Add description of changes
   - Wait for automatic checks to pass
   - Request review from team members

5. **Merge to Main**:
   - After approval and all checks pass
   - Merge pull request
   - Automatic deployment to production will start

### 8. Monitoring and Maintenance

- **Vercel Dashboard**: Monitor deployments, performance, and analytics
- **GitHub Actions**: Check workflow runs for any failures
- **Lighthouse Reports**: Monitor Core Web Vitals and performance
- **Error Tracking**: Set up Sentry or similar for error monitoring

### 9. Troubleshooting

**Deployment Fails**:
1. Check GitHub Actions logs
2. Verify all secrets are set correctly
3. Check Vercel dashboard for errors
4. Ensure environment variables are configured

**Build Errors**:
1. Test locally with `npm run build`
2. Check for TypeScript/ESLint errors
3. Verify all dependencies are installed
4. Check Node.js version compatibility

**Email Not Working**:
1. Verify SMTP credentials
2. Check email provider settings
3. Test with different email service
4. Check Vercel function logs
