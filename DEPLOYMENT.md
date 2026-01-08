# Ayass Hotel Website - Deployment Guide

## Overview

This is a modern, fully-functional hotel website built with Vite, React, TypeScript, and Tailwind CSS. The website features an AI-powered chat concierge with both online and offline capabilities.

## Quick Start

### Prerequisites

- Node.js 16+ and npm installed
- A web server for production deployment (Apache, Nginx, or any static hosting service)

### Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:8080`

3. **Build for Production**
   ```bash
   npm run build
   ```
   This creates an optimized production build in the `dist` folder.

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Deployment Options

### Option 1: Static File Hosting (Netlify, Vercel, GitHub Pages)

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to your hosting service.

**Netlify:**
- Drag and drop the `dist` folder to Netlify
- Or connect your Git repository and set build command to `npm run build`

**Vercel:**
- Run `vercel` in the project directory
- Or connect via GitHub and it will auto-detect Vite

**GitHub Pages:**
- Push the `dist` folder to a `gh-pages` branch
- Enable GitHub Pages in repository settings

### Option 2: Traditional Web Server (Apache/Nginx)

1. Build the project:
   ```bash
   npm run build
   ```

2. Copy the contents of the `dist` folder to your web server's document root:
   ```bash
   # Example for Apache on Linux
   cp -r dist/* /var/www/html/

   # Example for Windows IIS
   xcopy dist\* C:\inetpub\wwwroot\ /E /I
   ```

3. Configure your web server for Single Page Application (SPA) routing:

**Apache (.htaccess):**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**Nginx:**
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### Option 3: Docker Deployment

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:
```nginx
server {
  listen 80;
  location / {
    root /usr/share/nginx/html;
    index index.html;
    try_files $uri $uri/ /index.html;
  }
}
```

Build and run:
```bash
docker build -t ayass-hotel .
docker run -p 80:80 ayass-hotel
```

## Environment Configuration

The website supports environment variables for customization:

### Available Variables

Create a `.env` file in the project root:

```env
# API Endpoint (optional)
VITE_API_ENDPOINT=https://your-api-endpoint.com/webhook

# Offline Mode (optional)
# Set to 'true' to force offline mode with mock responses
# Set to 'false' to use API with automatic offline fallback
VITE_OFFLINE_MODE=false
```

### Offline Mode

The website includes a smart offline mode that:
- Automatically detects when the API is unavailable
- Falls back to intelligent mock responses
- Displays an offline indicator to users
- Allows full UI testing without internet connection

To force offline mode for testing:
```env
VITE_OFFLINE_MODE=true
```

## File Structure

```
dist/
├── assets/           # Bundled CSS, JS, and images
├── index.html        # Main HTML file
└── ...              # Other static assets
```

## Troubleshooting

### Issue: Blank page after deployment

**Solution:** Check that your web server is configured for SPA routing (see server configurations above).

### Issue: Assets not loading

**Solution:** Verify that the `base` path in `vite.config.ts` is set correctly:
- For root domain: `base: '/'`
- For subdirectory: `base: '/subdirectory/'`
- For flexible deployment: `base: './'` (current default)

### Issue: Chat not working

**Solution:** 
1. Check if offline mode is enabled in `.env`
2. Verify API endpoint is correct if using online mode
3. Check browser console for errors

### Issue: Fonts not loading

**Solution:** The website uses Google Fonts (DM Sans and Outfit). Ensure your server allows external font loading or download fonts locally.

## Performance Optimization

The build is already optimized with:
- Code splitting
- Asset compression
- Tree shaking
- Minification

For additional optimization:
1. Enable Gzip/Brotli compression on your web server
2. Set up CDN for static assets
3. Configure caching headers

## Security Considerations

1. **HTTPS:** Always use HTTPS in production
2. **CORS:** Configure CORS if using external API
3. **CSP:** Consider adding Content Security Policy headers
4. **Environment Variables:** Never commit `.env` files with sensitive data

## Support

For issues or questions:
1. Check the browser console for errors
2. Verify all dependencies are installed
3. Ensure Node.js version is 16 or higher
4. Review this documentation

## License

This project uses various open-source libraries. Check `package.json` for details.
