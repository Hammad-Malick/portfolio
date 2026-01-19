# 🚢 Deployment Guide

Complete guide for deploying your portfolio to production.

## Overview

We'll deploy:
- **Frontend** → Vercel (recommended) or Netlify
- **Backend** → Railway (recommended) or Render
- **Database** → MongoDB Atlas (already configured)

---

## 🗄️ Step 1: MongoDB Atlas Setup

MongoDB is already configured in your connection string. Ensure:

1. **Whitelist IP addresses** in MongoDB Atlas:
   - Go to Network Access
   - Add `0.0.0.0/0` (allow all) or specific IPs

2. **Create Database User:**
   - Database Access → Add New User
   - Username: `hammadmalick`
   - Set a strong password
   - Grant read/write permissions

3. **Update Connection String:**
   Replace `<db_password>` with your actual password in backend `.env`.

---

## 🖥️ Step 2: Deploy Backend (Railway)

### Why Railway?
- Free tier available
- Easy deployment from Git
- Automatic SSL
- Environment variable management

### Steps:

1. **Sign up for Railway:** [railway.app](https://railway.app)

2. **Create New Project:**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your repository
   - Select `backend` folder

3. **Set Environment Variables:**

   Go to project → Variables, add:

   ```
   MONGODB_URI=mongodb+srv://hammadmalick:<PASSWORD>@personal.rbxrw3k.mongodb.net/portfolio?retryWrites=true&w=majority&appName=Personal
   JWT_SECRET=your-production-secret-min-32-chars-random-string
   JWT_EXPIRATION=7d
   PORT=3000
   NODE_ENV=production
   FRONTEND_URL=https://your-frontend-domain.vercel.app
   ADMIN_EMAIL=your-admin@email.com
   ADMIN_PASSWORD=your-secure-password
   ```

4. **Configure Build Settings:**
   - Root Directory: `backend`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run start:prod`

5. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete
   - Get your backend URL (e.g., `https://your-app.railway.app`)

### Alternative: Render

Same process on [render.com](https://render.com):
- Create New Web Service
- Connect GitHub
- Set environment variables
- Deploy

---

## 🌐 Step 3: Deploy Frontend (Vercel)

### Why Vercel?
- Built for frontend frameworks
- Automatic HTTPS
- CDN distribution
- Git integration

### Steps:

1. **Sign up for Vercel:** [vercel.com](https://vercel.com)

2. **Import Project:**
   - Click "New Project"
   - Import from Git repository
   - Select your repo

3. **Configure Project:**
   - Framework Preset: **Angular**
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist/portfolio-frontend`

4. **Set Environment Variable:**
   
   Add in Vercel dashboard:
   ```
   PRODUCTION=true
   ```

5. **Update API URL:**

   Before deploying, update `frontend/src/environments/environment.prod.ts`:

   ```typescript
   export const environment = {
     production: true,
     apiUrl: 'https://your-backend.railway.app/api'  // Your Railway URL
   };
   ```

   Commit and push this change.

6. **Deploy:**
   - Click "Deploy"
   - Vercel will build and deploy
   - Get your URL (e.g., `https://your-portfolio.vercel.app`)

7. **Update Backend CORS:**

   Go back to Railway → Update `FRONTEND_URL`:
   ```
   FRONTEND_URL=https://your-portfolio.vercel.app
   ```

   Redeploy backend.

### Alternative: Netlify

Same process on [netlify.com](https://netlify.com):
- New site from Git
- Build command: `npm run build`
- Publish directory: `dist/portfolio-frontend`
- Add environment variables

---

## 🔐 Step 4: Security Hardening

### Backend

1. **Update JWT Secret:**
   ```bash
   # Generate a strong secret
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   Use this in `JWT_SECRET` environment variable.

2. **Update Admin Credentials:**
   Change `ADMIN_EMAIL` and `ADMIN_PASSWORD` in Railway.

3. **Whitelist Frontend URL:**
   Ensure `FRONTEND_URL` in Railway matches your Vercel domain.

4. **Enable Rate Limiting** (optional):
   Add to `backend/src/main.ts`:
   ```typescript
   import rateLimit from 'express-rate-limit';
   
   app.use(
     rateLimit({
       windowMs: 15 * 60 * 1000, // 15 minutes
       max: 100, // limit each IP to 100 requests per windowMs
     })
   );
   ```

### Frontend

1. **Remove Development Credentials:**
   Remove any hardcoded credentials or comments about default passwords.

2. **Enable HTTPS Only:**
   Vercel automatically provides HTTPS.

3. **Add Security Headers** in `vercel.json`:
   ```json
   {
     "headers": [
       {
         "source": "/(.*)",
         "headers": [
           {
             "key": "X-Content-Type-Options",
             "value": "nosniff"
           },
           {
             "key": "X-Frame-Options",
             "value": "DENY"
           },
           {
             "key": "X-XSS-Protection",
             "value": "1; mode=block"
           }
         ]
       }
     ]
   }
   ```

---

## 🧪 Step 5: Testing Production

### Test Checklist

1. **Frontend Access:**
   - [ ] Portfolio loads on production URL
   - [ ] All sections display correctly
   - [ ] Images and assets load
   - [ ] Animations work smoothly

2. **API Connection:**
   - [ ] Portfolio data fetches from backend
   - [ ] No CORS errors in console

3. **Authentication:**
   - [ ] Login modal opens
   - [ ] Can login with production credentials
   - [ ] JWT token stored correctly
   - [ ] Edit mode activates

4. **Editing:**
   - [ ] Can edit hero section
   - [ ] Can edit about section
   - [ ] Can edit skills
   - [ ] Can edit contact
   - [ ] Changes persist after refresh

5. **Mobile:**
   - [ ] Responsive on mobile devices
   - [ ] Touch interactions work
   - [ ] Animations perform well

---

## 🔄 Step 6: Continuous Deployment

### Auto-Deploy on Git Push

Both Vercel and Railway support automatic deployments:

1. **Push to main branch** → Automatically deploys to production
2. **Push to other branches** → Creates preview deployments (Vercel)

### Recommended Workflow:

```bash
# Development
git checkout develop
# Make changes
git commit -m "Add feature"
git push origin develop

# Production (when ready)
git checkout main
git merge develop
git push origin main
# → Triggers production deployment
```

---

## 📊 Step 7: Monitoring

### Frontend Monitoring (Vercel)

- **Analytics:** Vercel dashboard → Analytics
- **Errors:** Check deployment logs
- **Performance:** Lighthouse CI integration

### Backend Monitoring (Railway)

- **Logs:** Railway dashboard → Logs tab
- **Metrics:** CPU, Memory, Network usage
- **Uptime:** Railway provides automatic health checks

### MongoDB Monitoring

- **MongoDB Atlas Dashboard:**
  - Performance metrics
  - Query performance
  - Connection stats

---

## 🆘 Troubleshooting

### Issue: CORS Error

**Solution:**
- Ensure `FRONTEND_URL` in Railway matches your Vercel domain exactly
- Check for `http` vs `https`
- Redeploy backend after changing

### Issue: 404 on Portfolio Load

**Solution:**
- Check API URL in `environment.prod.ts`
- Verify backend is running (visit `https://your-backend.railway.app/api/portfolio`)
- Check Network tab in browser DevTools

### Issue: Login Not Working

**Solution:**
- Verify admin credentials in Railway environment variables
- Check backend logs in Railway
- Ensure JWT_SECRET is set

### Issue: Database Connection Failed

**Solution:**
- Check MongoDB Atlas IP whitelist
- Verify database user credentials
- Test connection string locally first

---

## 💰 Pricing

### Free Tiers

- **MongoDB Atlas:** 512 MB free
- **Railway:** $5 credit/month, ~$5-10/month after
- **Vercel:** Unlimited hobby projects
- **Netlify:** 100 GB bandwidth/month free

### Expected Costs

| Service | Monthly Cost |
|---------|--------------|
| MongoDB Atlas | Free (up to 512 MB) |
| Railway Backend | ~$5-10 |
| Vercel Frontend | Free |
| **Total** | **~$5-10/month** |

---

## 🔗 Custom Domain (Optional)

### Add Custom Domain to Vercel

1. Go to Vercel project → Settings → Domains
2. Add your domain (e.g., `www.hammadmalick.com`)
3. Update DNS records at your registrar:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### Add Custom Domain to Railway

1. Go to Railway project → Settings → Domains
2. Add custom domain
3. Update DNS records:
   ```
   Type: CNAME
   Name: api
   Value: your-project.railway.app
   ```

---

## ✅ Post-Deployment Checklist

- [ ] Frontend deployed and accessible
- [ ] Backend deployed and responding
- [ ] Database connected and populated
- [ ] Login works with production credentials
- [ ] All CRUD operations work
- [ ] HTTPS enabled on both frontend and backend
- [ ] Environment variables secured
- [ ] Default credentials changed
- [ ] CORS configured correctly
- [ ] Mobile responsive working
- [ ] SEO meta tags added
- [ ] Analytics added (Google Analytics, etc.)
- [ ] Error monitoring set up (Sentry, etc.)

---

## 🚀 Going Live

Once everything is tested:

1. **Update your resume/CV** with the portfolio URL
2. **Share on LinkedIn/Twitter**
3. **Add to GitHub profile**
4. **Submit to design galleries** (Awwwards, etc.)

---

**Congratulations! Your portfolio is live! 🎉**

For support, refer to:
- [Railway Docs](https://docs.railway.app)
- [Vercel Docs](https://vercel.com/docs)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com)
