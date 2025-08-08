# Deployment Instructions for Vercel

## Prerequisites
1. Install Vercel CLI: `npm i -g vercel`
2. Create Vercel account at https://vercel.com
3. Setup email service (Gmail, SendGrid, etc.)

## Deployment Steps

### 1. Local Build Test
```bash
npm run build
npm run start
```

### 2. Environment Variables Setup
Configure these in Vercel dashboard or via CLI:

**Required:**
- `SMTP_HOST` - Your email provider's SMTP host
- `SMTP_PORT` - SMTP port (usually 587)
- `SMTP_SECURE` - false for port 587, true for port 465
- `SMTP_USER` - Your email address
- `SMTP_PASS` - Your email password or app-specific password
- `FROM_EMAIL` - Sender email address
- `TO_EMAIL` - Recipient email address for contact forms

**Optional:**
- `NEXT_PUBLIC_SITE_URL` - Your production domain
- `NODE_ENV` - Set to "production"

### 3. Deploy to Vercel

#### Option A: Via GitHub (Recommended)
1. Push code to GitHub repository
2. Import project in Vercel dashboard
3. Connect repository and deploy

#### Option B: Direct Deploy
```bash
# Login to Vercel
vercel login

# Deploy to staging
vercel

# Deploy to production
vercel --prod
```

### 4. Post-Deployment
1. Test contact form functionality
2. Verify all sections load correctly
3. Check responsive design on mobile
4. Test multi-language features (when implemented)

## Environment Variables via Vercel CLI
```bash
# Set environment variables
vercel env add SMTP_HOST production
vercel env add SMTP_PORT production
vercel env add SMTP_USER production
# ... continue for all variables

# List environment variables
vercel env ls
```

## Domain Configuration
1. Add custom domain in Vercel dashboard
2. Update DNS settings as instructed
3. SSL certificate will be automatically provisioned

## Performance Optimization
- Images are already optimized with Next.js Image component
- Static generation is enabled for optimal performance
- Tailwind CSS is purged in production build

## Troubleshooting
- Check Vercel function logs for API errors
- Verify environment variables are set correctly
- Ensure email credentials are valid
- Test SMTP connection separately if needed
