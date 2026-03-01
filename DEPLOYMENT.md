# Deployment Guide (Future Reference)

This document provides guidance for deploying MindCup to production when ready. Current project is in local development - NOT YET deployed.

## ⚠️ Current Status

**MindCup is currently:**
- ✅ Fully functional in local development
- ✅ Production-ready code quality
- ❌ NOT deployed to production servers
- ❌ Backend not publicly accessible
- ❌ No live demo available

**Recommended timing for deployment:**
- When you have stable income or GitHub Student Pack credits
- After completing internship or securing freelance work
- When you want to showcase live version for job interviews

---

## Frontend Deployment: GitHub Pages

GitHub Pages provides free, unlimited hosting for static sites forever.

### Prerequisites

1. GitHub account (free tier sufficient)
2. Repository set to public
3. Frontend built and ready

### Deployment Steps

1. **Update Vite Configuration**

Edit `mindcup-frontend/vite.config.js`:
```javascript
export default defineConfig({
  base: '/mindcup/', // Change 'mindcup' to your repo name
  // ... rest of config
});
```

2. **Build Frontend**
```bash
cd mindcup-frontend
npm run build
```

3. **Push to GitHub**
```bash
# One-time setup
git init
git add .
git commit -m "Initial MindCup commit"
git branch -M main
git remote add origin https://github.com/your-username/mindcup.git
git push -u origin main
```

4. **Enable GitHub Pages**
   - Go to your repository → Settings → Pages
   - Select "Deploy from a branch"
   - Choose branch: `main`, folder: `/dist`
   - Save

5. **Access Your Site**
   ```
   https://your-username.github.io/mindcup/
   ```

Your frontend will be live within minutes and updates automatically with each push!

---

## Backend Deployment: DigitalOcean (Recommended for Student)

Using GitHub Student Pack, you get $100-200/year in credits.

### Prerequisites

1. DigitalOcean account (free $200 trial available)
2. GitHub Student Pack claimed for extra credits
3. SSH key generated locally

### Deployment Steps

#### Step 1: Setup DigitalOcean

```bash
# Generate SSH key if you don't have one
ssh-keygen -t rsa -b 4096 -f ~/.ssh/do_key

# Copy public key
cat ~/.ssh/do_key.pub
```

- Create DigitalOcean account
- Add SSH key in Security → SSH Keys
- Add GitHub Student Pack credits in Billing

#### Step 2: Create Managed Database

1. Go to Databases → Create
2. Select PostgreSQL
3. Choose: 
   - Engine: PostgreSQL
   - Version: 15 or higher
   - Cluster capacity: Basic (single node)
   - Region: Choose closest to you
4. Creates automatically with SSL support

#### Step 3: Create App Platform Deployment

1. Go to Apps → Create App
2. Connect GitHub account
3. Select your mindcup repository
4. Configure:
   - **Service Type:** Web Service
   - **Build Command:** `npm install && npm run migrate`
   - **Run Command:** `npm run dev`
   - **HTTP Routes:** Leave default (/api)

#### Step 4: Environment Variables

In App Platform, add these environment variables:
```
NODE_ENV=production
PORT=8080
JWT_SECRET=[Generate new secure value]
ENCRYPTION_KEY=[Generate new 32-char key]
DB_HOST=[From managed database connection info]
DB_PORT=25060
DB_NAME=postgres
DB_USER=[Created in managed database]
DB_PASSWORD=[Strong password you set]
CORS_ORIGIN=https://your-username.github.io/mindcup
```

#### Step 5: Deploy

1. Click "Deploy" in App Platform
2. Watch build logs for errors
3. When green, get your app URL: `https://mindcup-xxxxx.ondigitalocean.app`

#### Step 6: Update Frontend API URL

Edit `mindcup-frontend/src/config/api.js`:

```javascript
export const config = {
  production: {
    API_URL: 'https://mindcup-xxxxx.ondigitalocean.app/api',
    API_AUTH_URL: 'https://mindcup-xxxxx.ondigitalocean.app/api/auth',
  },
  // ...
};
```

Then:
```bash
npm run build
git add . && git commit -m "Update production API URLs"
git push
```

---

## Alternative Backends: Railway or Render

### Railway.app

- **Pros:** Generous free tier, student benefits
- **Cons:** May deprecate free tier in future
- **Setup:** Connect GitHub, auto-deploy

### Render.com

- **Pros:** Long free tier track record, auto-scaling
- **Cons:** Can be slow on free tier
- **Setup:** Similar to Railway

---

## Post-Deployment Checklist

After deploying:

1. **Security Verification**
   - [ ] HTTPS is enabled on both frontend and backend
   - [ ] No console errors revealing sensitive info
   - [ ] Rate limiting is working
   - [ ] CORS is restricted to your domains

2. **Functional Testing**
   - [ ] Login/register flow works
   - [ ] Booking flow completes
   - [ ] Database queries return correct data
   - [ ] Encrypted notes are stored/retrieved correctly

3. **Performance Testing**
   - [ ] Frontend loads in < 3 seconds
   - [ ] API responses < 500ms
   - [ ] Database queries < 100ms

4. **Monitoring Setup**
   - [ ] Error tracking enabled (Sentry free tier)
   - [ ] Uptime monitoring enabled (UptimeRobot free tier)
   - [ ] Email alerts configured for errors

---

## Cost Analysis Over 2-3 Years

### Frontend (GitHub Pages)
- **Cost:** $0 (free forever)

### Backend + Database (DigitalOcean)

**Year 1:**
- GitHub Student Pack: $200 credit
- Usage cost: ~$72 (if no student credit)
- **Your cost: $0**

**Year 2:**
- Monthly cost: $6-15 (after student pack expires)
- **Annual cost: $72-180**

**Year 3:**
- Same as Year 2
- **Annual cost: $72-180**

**Total 3-Year Cost:** $144-360 (without student credits)

This makes it sustainable even on student budget.

---

## Emergency Procedures

### If Backend Goes Down

1. Check DigitalOcean dashboard for errors
2. View App Platform logs
3. Common causes:
   - Database connection issue → verify credentials
   - Out of memory → upgrade instance
   - Deployment error → check build logs

### If Secrets Are Compromised

1. SSH into server: `ssh root@your-app-ip`
2. Update `.env` with new values
3. Restart app
4. Rotate database password
5. Revoke old JWT tokens

### If Database Disk is Full

1. Backup database first
2. DigitalOcean has auto-backups
3. Delete old data or upgrade storage

---

## Monitoring Tools (Free Tier)

- **Error Tracking:** Sentry (50k events/month free)
- **Uptime Monitoring:** UptimeRobot (50 checks free)
- **Log Aggregation:** Logtail (100MB/day free)
- **Analytics:** Plausible ($9/month)

---

## FAQ for Deployment

**Q: Can I deploy before graduation?**  
A: Yes! But recommend waiting until you have stable income or internship.

**Q: Will GitHub Pages work if backend is down?**  
A: Yes, frontend still loads but can't book consultations.

**Q: How to backup my database?**  
A: DigitalOcean automatically backups daily. Download backups anytime.

**Q: Can I migrate to different hosting later?**  
A: Yes, database and code are portable. Plan 2-3 hours for migration.

**Q: Total cost to go live?**  
A: $0 with GitHub Student Pack, ~$72-180/year after.

---

## Next Steps

When ready to deploy (future):

1. Claim GitHub Student Pack (if not done)
2. Generate strong credentials
3. Follow this guide
4. Test thoroughly on production
5. Setup monitoring
6. Document access credentials securely

---

**Last Updated:** March 2026  
**Status:** Pre-deployment  
**Version:** 1.0
