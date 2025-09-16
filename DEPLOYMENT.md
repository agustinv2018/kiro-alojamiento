# Deployment Guide - Robinson Alojamientos

## Vercel Deployment Setup

### Prerequisites
1. Vercel account (https://vercel.com)
2. GitHub repository connected to Vercel
3. Production database (Supabase recommended)

### Environment Variables Configuration

The following environment variables must be configured in Vercel dashboard:

#### Database
```
DATABASE_URL=postgresql://username:password@host:port/database_name
```

#### Authentication
```
NEXTAUTH_SECRET=your-production-secret-key-32-chars-min
NEXTAUTH_URL=https://your-domain.vercel.app
```

#### Payment Gateways
```
# MercadoPago (Argentina)
MERCADOPAGO_ACCESS_TOKEN=your-production-mercadopago-token
MERCADOPAGO_PUBLIC_KEY=your-production-mercadopago-public-key

# Stripe (International)
STRIPE_SECRET_KEY=sk_live_your-production-stripe-secret
STRIPE_PUBLISHABLE_KEY=pk_live_your-production-stripe-publishable
```

#### Email Service
```
EMAIL_API_KEY=your-production-email-service-key
EMAIL_FROM=noreply@yourdomain.com
```

#### External Integrations
```
INSTAGRAM_ACCESS_TOKEN=your-instagram-business-token
WHATSAPP_NUMBER=+5492901234567
```

#### Caching & Monitoring
```
REDIS_URL=redis://your-redis-instance:6379
SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id
```

### Deployment Steps

1. **Connect Repository to Vercel**
   - Go to Vercel dashboard
   - Click "New Project"
   - Import your GitHub repository
   - Select "robinson-alojamientos" project

2. **Configure Build Settings**
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

3. **Set Environment Variables**
   - Go to Project Settings > Environment Variables
   - Add all variables listed above
   - Set them for Production, Preview, and Development environments

4. **Configure Domains**
   - Add your custom domain in Project Settings > Domains
   - Configure DNS records as instructed by Vercel

5. **Database Migration**
   - Ensure your production database is set up
   - Run migrations: `npx prisma migrate deploy`
   - Seed initial data if needed: `npm run db:seed`

### Automatic Deployment

- **Main Branch**: Automatically deploys to production
- **Feature Branches**: Create preview deployments
- **Pull Requests**: Generate preview URLs for testing

### Build Optimization

The project is configured with:
- Automatic static optimization
- Image optimization with Next.js Image component
- API routes with 30-second timeout
- Regional deployment (US East - iad1)

### Monitoring

After deployment, monitor:
- Build logs in Vercel dashboard
- Runtime logs for API routes
- Error tracking via Sentry
- Performance metrics in Vercel Analytics

### Troubleshooting

Common issues and solutions:
1. **Build Failures**: Check environment variables and dependencies
2. **Database Connection**: Verify DATABASE_URL and network access
3. **API Timeouts**: Check function duration limits
4. **Static Generation**: Ensure ISR is properly configured