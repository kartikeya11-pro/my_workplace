# 🚀 Installation & Setup Guide

## Quick Start

### 1. Backend Setup

```bash
cd backend

# Install dependencies (including new security packages)
npm install

# Create .env file from template
cp .env.example .env

# Edit .env with your actual values
# CRITICAL: Add your real Firebase credentials, MongoDB URI, Cloudinary keys, etc.
nano .env  # or use your editor

# Start development server
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# Edit .env with your Firebase config
nano .env  # or use your editor

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

---

## Backend Dependencies Added

### Security & Validation
```bash
npm install express-rate-limit express-validator
```

These are already added to `package.json`, so `npm install` will get them.

**What they do:**
- `express-rate-limit`: Prevents brute force attacks
- `express-validator`: Input validation & sanitization

### Example Usage in Routes:
```javascript
const { validateLogin } = require('../middlewares/validationMiddleware');
const authLimiter = require('express-rate-limit')(...);

router.post('/login', authLimiter, validateLogin, authController.login);
```

---

## Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development

# Firebase Admin SDK
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@...iam.gserviceaccount.com

# Database
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/dbname

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Allowed Origins (CORS)
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000,https://yourdomain.com

# Email
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api

VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

---

## Important Security Notes ⚠️

### 1. **Never Commit .env Files**
```bash
# .env files are gitignored automatically
# Check your .gitignore includes:
# .env
# .env.local
# .env.*.local
```

### 2. **Revoke Exposed Credentials IMMEDIATELY**
If running this project for the first time and seeing old `.env`:

1. **Firebase** → Console → Project Settings → Service Accounts → Revoke old key
2. **MongoDB** → Generate new credentials with restricted access
3. **Cloudinary** → Regenerate API keys
4. **Generate New Credentials** → Use in fresh `.env`

### 3. **Use .env.example as Template**
- `.env.example` contains NO real secrets
- It's safe to commit to version control
- Developers copy it and fill in their own values
- Commit `.env.example`, NOT `.env`

### 4. **Production Deployment**
- Use environment variables from hosting platform (Vercel, Heroku, AWS, etc.)
- Never hardcode credentials
- Consider secret management services:
  - AWS Secrets Manager
  - HashiCorp Vault
  - GitHub Secrets (for CI/CD)
  - Vercel Environment Variables

---

## Development Tips

### Run Both Frontend & Backend
Option 1 - Two Terminals:
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

Option 2 - Using Concurrently (optional):
```bash
npm install -D concurrently

# Root package.json
{
  "scripts": {
    "dev": "concurrently \"cd backend && npm run dev\" \"cd frontend && npm run dev\""
  }
}
```

### API Testing
- Frontend client: Navigate to `http://localhost:5173`
- API health check: `http://localhost:5000/api/health`

### Database
- Firebase is configured
- No additional setup needed if credentials are valid

---

## Troubleshooting

### Firebase Connection Error
```
Error: Could not load the default credentials
```
**Solution:** Check `FIREBASE_PRIVATE_KEY` is properly escaped in `.env`

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** Add frontend URL to `ALLOWED_ORIGINS` in backend `.env`

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** 
```bash
# Change PORT in .env
PORT=5001

# Or kill process
lsof -i :5000  # Find process
kill -9 <PID>   # Kill it
```

### Module Not Found Errors
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

---

## Production Checklist

Before deploying:

- [ ] All `.env` files removed from git history
- [ ] New credentials generated for production
- [ ] ALLOWED_ORIGINS updated with production domain
- [ ] HTTPS/SSL enabled
- [ ] Firebase Security Rules configured
- [ ] Database backups enabled
- [ ] Monitoring & logging setup
- [ ] Error tracking configured (Sentry, etc.)
- [ ] Rate limiting tested
- [ ] Validation rules tested
- [ ] Dark mode tested in all browsers
- [ ] Mobile responsiveness verified

---

## Support & Help

- Check `IMPROVEMENTS.md` for detailed changes
- See `UI_COMPONENTS_GUIDE.md` for component usage
- Test all features after setup
- Report issues in order of severity

---

**Setup Complete! Happy coding! 🚀**
