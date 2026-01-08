# Production Build Guide

## Quick Start

### Option 1: One Command (Recommended)

```bash
npm run production
```

This will:
- Build the React frontend and output to `dist/` folder
- Optimize and minify all assets
- Start the production server on port 5000
- Serve both API routes and static frontend files

### Option 2: Windows Scripts

**PowerShell:**
```powershell
.\start-production.ps1
```

**Command Prompt:**
```cmd
start-production.bat
```

### Option 3: Manual Steps

#### 1. Build the Application

```bash
npm run build
```

This will:
- Build the React frontend and output to `dist/` folder
- Optimize and minify all assets
- Create production-ready static files

#### 2. Run Production Server

```bash
npm run start
```

This will:
- Start the production server on port 5000 (or PORT environment variable)
- Serve both API routes and static frontend files

## Alternative: Run Build and Server Separately

```bash
# Step 1: Build frontend
npm run build

# Step 2: Start production server
npm run start
```

## Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB Connection (required)
MONGODB_URI=mongodb://localhost:27017/createx_architects
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/createx_architects

# Server Port (optional, defaults to 5000)
PORT=5000

# Gemini API Key (required for AI assistant)
GEMINI_API_KEY=your_api_key_here
# Or
API_KEY=your_api_key_here

# Node Environment (automatically set by npm scripts)
NODE_ENV=production
```

## Production Server Features

The production server:
- ✅ Serves the built React frontend from `dist/` folder
- ✅ Handles all API routes (`/api/*`)
- ✅ Serves static assets (CSS, JS, images)
- ✅ Handles client-side routing (SPA)
- ✅ Connects to MongoDB database
- ✅ Provides all API endpoints

## Deployment Options

### Option 1: Single Server (Recommended)

The production build runs everything on one server:
- Frontend: Served as static files
- Backend: Express API server
- Database: MongoDB (local or cloud)

**Pros:**
- Simple deployment
- Single port to manage
- Lower cost

**Cons:**
- All traffic goes through one server
- Less scalable

### Option 2: Separate Frontend/Backend

Deploy frontend and backend separately:

**Frontend (Vercel/Netlify):**
```bash
npm run build
# Deploy dist/ folder
```

**Backend (Railway/Render/Heroku):**
```bash
npm run start
# Deploy server.ts
```

**Pros:**
- Better scalability
- CDN for frontend
- Independent scaling

**Cons:**
- More complex setup
- CORS configuration needed
- Higher cost

## Production Checklist

Before deploying:

- [ ] Set all environment variables
- [ ] MongoDB is accessible and running
- [ ] GEMINI_API_KEY is set
- [ ] Build completes without errors
- [ ] Test all API endpoints
- [ ] Test frontend functionality
- [ ] Check error handling
- [ ] Verify image loading
- [ ] Test contact form
- [ ] Test AI assistant
- [ ] Check mobile responsiveness
- [ ] Verify theme toggle works

## Testing Production Build Locally

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm run start
   ```

3. Open browser:
   ```
   http://localhost:5000
   ```

4. Test all features:
   - Navigation
   - API calls
   - Contact form
   - AI assistant
   - Theme toggle

## Common Issues

### Issue: "Cannot find module 'dist/index.html'"
**Solution:** Make sure you ran `npm run build` first

### Issue: "MongoDB connection error"
**Solution:** 
- Check MongoDB is running
- Verify MONGODB_URI is correct
- Check network/firewall settings

### Issue: "AI assistant not working"
**Solution:**
- Verify GEMINI_API_KEY is set
- Check API key is valid
- Check server logs for errors

### Issue: "API routes return 404"
**Solution:**
- Ensure server is running
- Check PORT environment variable
- Verify routes are defined in server.ts

## Performance Optimization

The production build includes:
- ✅ Minified JavaScript and CSS
- ✅ Optimized images
- ✅ Code splitting
- ✅ Tree shaking
- ✅ Lazy loading for images
- ✅ Optimized bundle sizes

## Security Notes

- ✅ API keys are server-side only
- ✅ CORS is configured
- ✅ Input validation on all endpoints
- ✅ Error messages don't leak sensitive info
- ⚠️ Add rate limiting in production
- ⚠️ Add HTTPS/SSL certificate
- ⚠️ Set secure cookie options if using sessions

## Monitoring

Recommended monitoring:
- Server logs
- Error tracking (Sentry, Rollbar)
- API response times
- Database connection status
- Memory usage
- CPU usage

## Backup Strategy

- MongoDB: Set up automated backups
- Environment variables: Store securely (use secrets manager)
- Code: Version control (Git)
- Database: Regular exports

---

**Ready to deploy!** 🚀

