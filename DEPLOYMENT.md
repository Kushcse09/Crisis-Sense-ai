# CrisisSense AI - Deployment Guide

## Quick Deploy

### Vercel (Recommended)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit: CrisisSense AI"
git remote add origin https://github.com/yourusername/crisissense-ai.git
git push -u origin main
```

2. **Deploy to Vercel**
- Visit [vercel.com](https://vercel.com)
- Click "Import Project"
- Select your GitHub repository
- Click "Deploy"

**Done!** Your app will be live at `https://crisissense-ai.vercel.app`

### Netlify

1. **Build Settings**
```
Build command: npm run build
Publish directory: .next
```

2. **Deploy**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Self-Hosted

1. **Build**
```bash
npm install
npm run build
```

2. **Start**
```bash
npm start
# App runs on http://localhost:3000
```

3. **Production Server**
```bash
# Using PM2
npm install -g pm2
pm2 start npm --name "crisissense" -- start

# Using Docker
docker build -t crisissense-ai .
docker run -p 3000:3000 crisissense-ai
```

## Environment Variables

Create `.env.local` for production:

```env
# Required
NEXT_PUBLIC_APP_URL=https://your-domain.com

# Optional - Real Blockchain
NEXT_PUBLIC_BLOCKCHAIN_RPC_URL=https://mainnet.infura.io/v3/YOUR_KEY
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
PRIVATE_KEY=your_private_key

# Optional - Analytics
NEXT_PUBLIC_ANALYTICS_ID=G-XXXXXXXXXX

# Optional - Feature Flags
NEXT_PUBLIC_ENABLE_BLOCKCHAIN=true
NEXT_PUBLIC_ENABLE_EXPORT=true
```

## Pre-Deployment Checklist

### Code Quality
- [ ] Run `npm run typecheck` - No errors
- [ ] Run `npm run lint` - No warnings
- [ ] Run `npm run build` - Successful build
- [ ] Test all pages locally
- [ ] Test on mobile devices

### Content
- [ ] Update crisis helpline numbers for target region
- [ ] Review all disclaimer text
- [ ] Check privacy policy
- [ ] Verify all links work

### Performance
- [ ] Lighthouse score > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 3s
- [ ] Bundle size optimized

### Security
- [ ] No API keys in code
- [ ] Environment variables set
- [ ] HTTPS enabled
- [ ] CSP headers configured

### Accessibility
- [ ] Keyboard navigation works
- [ ] Screen reader tested
- [ ] Color contrast verified
- [ ] ARIA labels present

## Domain Setup

### Custom Domain on Vercel

1. Go to Project Settings - Domains
2. Add your domain: `crisissense.ai`
3. Configure DNS:
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### SSL Certificate
- Automatically provisioned by Vercel/Netlify
- Free Let's Encrypt certificate
- Auto-renewal enabled

## Monitoring

### Vercel Analytics
```bash
npm install @vercel/analytics
```

Add to `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Error Tracking (Sentry)
```bash
npm install @sentry/nextjs
```

Configure `sentry.config.js`:
```javascript
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run typecheck
      - run: npm run lint
      - run: npm run build
```

## Database Migration (Future)

When moving from localStorage to database:

### Supabase
```bash
npm install @supabase/supabase-js
```

### Prisma
```bash
npm install prisma @prisma/client
npx prisma init
```

### MongoDB
```bash
npm install mongodb
```

## Security Headers

Add to `next.config.js`:
```javascript
module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};
```

## Progressive Web App

Add `manifest.json`:
```json
{
  "name": "CrisisSense AI",
  "short_name": "CrisisSense",
  "description": "Personal crisis prediction",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0a0a14",
  "theme_color": "#ff0080",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

## Internationalization

### Next.js i18n
```javascript
// next.config.js
module.exports = {
  i18n: {
    locales: ['en', 'es', 'fr'],
    defaultLocale: 'en',
  },
};
```

## Performance Optimization

### Image Optimization
```typescript
import Image from 'next/image';

<Image
  src="/hero.png"
  width={800}
  height={600}
  alt="CrisisSense AI"
  priority
/>
```

### Code Splitting
```typescript
import dynamic from 'next/dynamic';

const ARForecast = dynamic(() => import('@/components/ARForecast'), {
  loading: () => <p>Loading...</p>,
  ssr: false,
});
```

## Testing in Production

### Smoke Tests
```bash
# Test critical paths
curl https://your-domain.com
curl https://your-domain.com/dashboard
curl https://your-domain.com/api/getLogs
```

### Load Testing
```bash
# Using Apache Bench
ab -n 1000 -c 10 https://your-domain.com/

# Using k6
k6 run load-test.js
```

## Rollback Strategy

### Vercel
- Automatic deployment history
- One-click rollback in dashboard
- Instant rollback (< 1 minute)

### Manual Rollback
```bash
git revert HEAD
git push origin main
```

## Post-Deployment

### Update Crisis Resources
Ensure helpline numbers are correct for your region:
- US: 988
- UK: 116 123
- Australia: 13 11 14
- Canada: 1-833-456-4566

### Monitor First 24 Hours
- Check error logs
- Monitor performance
- Review user feedback
- Test all features

### Announce Launch
- Social media
- Product Hunt
- Hacker News
- Mental health communities

## You're Live!

Your CrisisSense AI app is now helping people predict and prevent personal crises.

**Remember**: Monitor the app regularly and be responsive to user feedback, especially given the sensitive nature of mental health.

---

**Need Help?** Check the [README](README.md) or open an issue on GitHub.
