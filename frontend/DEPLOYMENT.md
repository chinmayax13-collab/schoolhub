# 🚀 Frontend Deployment Guide

## 📋 Production Checklist

### ✅ **Ready for Production:**

- Package.json has correct build scripts
- Vite config optimized for production
- Environment variables configured
- API endpoints use environment variables
- SPA routing configured for Netlify
- Build optimization with code splitting

## 🌐 **Deployment Options**

### **1. Netlify (Recommended)**

#### **Quick Deploy:**

1. Build the project:

   ```bash
   cd frontend
   npm run build
   ```

2. Drag and drop the `dist/` folder to Netlify

#### **Git-based Deploy:**

1. Connect your GitHub repository to Netlify
2. Set build settings:
   - **Build command:** `cd frontend && npm run build`
   - **Publish directory:** `frontend/dist`
   - **Environment variables:** `VITE_API_BASE_URL=your-backend-url`

### **2. Vercel**

1. Install Vercel CLI:

   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   cd frontend
   vercel --prod
   ```

### **3. GitHub Pages**

Add to `vite.config.js`:

```javascript
export default defineConfig({
  base: "/schoolhub/", // Your repository name
  // ... other config
});
```

## 🔧 **Environment Configuration**

### **Development:**

```env
VITE_API_BASE_URL=http://localhost:3000
```

### **Production:**

```env
VITE_API_BASE_URL=https://your-backend-api.herokuapp.com
```

## 📦 **Build Commands**

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🔍 **Build Output**

The build creates:

- `dist/index.html` - Main HTML file
- `dist/assets/` - Optimized JS, CSS, and images
- `dist/_redirects` - SPA routing for Netlify

## ⚡ **Performance Optimizations**

- **Code splitting** by vendor, router, forms, and HTTP libraries
- **Terser minification** for smaller bundle size
- **Tree shaking** removes unused code
- **Asset optimization** for images and fonts

## 🛠️ **Troubleshooting**

### **Build Issues:**

```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

### **Routing Issues:**

- Ensure `_redirects` file is in `public/` folder
- Check environment variables are set correctly

### **API Issues:**

- Verify `VITE_API_BASE_URL` environment variable
- Check CORS settings on backend
- Ensure backend is deployed and accessible

---

**Your frontend is now production-ready! 🎉**
