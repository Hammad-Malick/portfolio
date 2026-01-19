# ⚡ Quick Start Guide

Get your portfolio running in **5 minutes**!

## 📋 Prerequisites

✅ Node.js 18+ installed  
✅ npm installed  
✅ MongoDB Atlas account (free tier)  
✅ Code editor (VS Code recommended)

---

## 🚀 Setup in 5 Steps

### Step 1: Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies (in another terminal)
cd frontend
npm install
```

### Step 2: Configure Backend

1. Navigate to `backend/` folder
2. Copy `env.example` to `.env`:
   ```bash
   cp env.example .env
   ```
3. Open `.env` and **update MongoDB password**:
   ```env
   MONGODB_URI=mongodb+srv://hammadmalick:YOUR_PASSWORD@personal.rbxrw3k.mongodb.net/portfolio?retryWrites=true&w=majority&appName=Personal
   ```

   Replace `YOUR_PASSWORD` with your MongoDB Atlas password.

4. (Optional) Change admin credentials:
   ```env
   ADMIN_EMAIL=your-email@example.com
   ADMIN_PASSWORD=YourSecurePassword123
   ```

### Step 3: Start Backend

```bash
cd backend
npm run start:dev
```

You should see:
```
🚀 Portfolio Backend running on http://localhost:3000/api
✅ Default admin created: admin@portfolio.com
✅ Default portfolio created
```

### Step 4: Start Frontend

In a new terminal:

```bash
cd frontend
npm start
```

You should see:
```
** Angular Live Development Server is listening on localhost:4200 **
```

### Step 5: Open Browser

Navigate to: **http://localhost:4200**

🎉 **Your portfolio is running!**

---

## 🔐 Login as Admin

1. Click **"Admin Login"** in the header
2. Enter credentials:
   - **Email:** admin@portfolio.com
   - **Password:** Admin@123456
3. Click **"Login"**

✅ You're now in **edit mode**!

---

## ✏️ Edit Your Portfolio

### Hero Section (Name, Title, Summary)

1. Hover over the hero section
2. Click on any field (name, title, or summary)
3. Edit inline
4. Press `Enter` or click outside to save

### About Section

1. Scroll to "About Me"
2. Hover and click "Edit"
3. Edit in textarea
4. Click "Save Changes"

### Skills Section

1. Scroll to "Skills & Expertise"
2. Click the edit icon (✏️) on any category
3. Edit skills (comma-separated)
4. Click "Save"

### Contact Section

1. Scroll to "Get in Touch"
2. Click on email, phone, LinkedIn, or GitHub
3. Edit inline
4. Press `Enter` to save

---

## 📁 Project Files Overview

```
portfolio/
├── backend/              # NestJS API
│   ├── src/
│   ├── .env             # ⚠️ Configure this!
│   └── package.json
│
├── frontend/            # Angular App
│   ├── src/
│   │   ├── app/
│   │   └── styles.css
│   └── package.json
│
├── README.md            # Full documentation
├── DEPLOYMENT.md        # Deploy to production
└── QUICK_START.md       # This file
```

---

## 🛠️ Common Commands

### Backend

```bash
cd backend

# Development
npm run start:dev      # Start with hot-reload

# Production
npm run build          # Build for production
npm run start:prod     # Start production server
```

### Frontend

```bash
cd frontend

# Development
npm start              # Start dev server (port 4200)

# Production
npm run build          # Build for production
```

---

## 🐛 Troubleshooting

### Issue: "Cannot connect to MongoDB"

**Solution:**
- Check your MongoDB Atlas password in `backend/.env`
- Ensure IP address is whitelisted in MongoDB Atlas (Network Access)
- Try using `0.0.0.0/0` to allow all IPs (for development)

### Issue: "CORS error" in browser

**Solution:**
- Ensure backend is running on port 3000
- Check `FRONTEND_URL` in `backend/.env` is `http://localhost:4200`
- Restart backend after changing .env

### Issue: "Module not found"

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Port 3000 already in use"

**Solution:**
```bash
# Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## 📝 Customization Tips

### Change Primary Color

Edit `frontend/tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#0ea5e9',  // Change to your color
        600: '#0284c7',
      }
    }
  }
}
```

### Update Portfolio Content

1. **Method 1:** Login and edit inline (easiest)
2. **Method 2:** Edit `backend/src/portfolio/portfolio.service.ts` (look for `createDefaultPortfolio()`)
3. **Method 3:** Use API directly (Postman/Insomnia)

### Add Your Photo

1. Add image to `frontend/src/assets/images/`
2. Update hero component template
3. Reference: `<img src="assets/images/your-photo.jpg" />`

---

## 🚀 Next Steps

1. **Customize Content:** Update all sections with your information
2. **Add CV PDF:** Upload CV and add URL to hero section
3. **Test Editing:** Try editing all sections
4. **Test Mobile:** Open on phone to check responsiveness
5. **Deploy:** Follow `DEPLOYMENT.md` when ready

---

## 📚 Learn More

- **Full Documentation:** [README.md](./README.md)
- **Architecture Details:** [ARCHITECTURE.md](./ARCHITECTURE.md)
- **Deployment Guide:** [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Backend API Docs:** [backend/README.md](./backend/README.md)
- **Frontend Docs:** [frontend/README.md](./frontend/README.md)

---

## 🆘 Need Help?

1. Check the troubleshooting section above
2. Read the full README.md
3. Check browser console for errors
4. Check backend terminal for errors
5. Verify MongoDB connection

---

## ✅ Checklist

Before considering setup complete:

- [ ] Backend running on http://localhost:3000
- [ ] Frontend running on http://localhost:4200
- [ ] Portfolio loads in browser
- [ ] Can login with admin credentials
- [ ] Edit mode activates after login
- [ ] Can edit hero section inline
- [ ] Can edit about section
- [ ] Can edit skills
- [ ] Can edit contact
- [ ] Changes save successfully
- [ ] Toast notifications appear

---

**🎉 Congratulations! You're ready to build your professional portfolio!**

Happy coding! 🚀
