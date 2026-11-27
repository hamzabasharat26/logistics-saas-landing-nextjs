# DockTrack - Quick Start Guide

## ⚠️ Important: Node.js Version Requirement

**DockTrack requires Node.js version 20.9.0 or higher.**

Your current version: **18.18.2**

### Upgrade Node.js

#### Option 1: Using NVM (Node Version Manager) - Recommended
```bash
# Install NVM from: https://github.com/coreybutler/nvm-windows

# Install Node.js 20
nvm install 20

# Use Node.js 20
nvm use 20

# Verify installation
node --version
```

#### Option 2: Direct Download
Download and install Node.js 20 LTS from: https://nodejs.org/

---

## 🚀 Getting Started

Once you have Node.js 20+ installed:

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Your Browser
Navigate to: **http://localhost:3000**

---

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start development server (hot reload)

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

---

## 🎯 Quick Feature Tour

### Dashboard (/)
1. Enter any URL in the input field
2. Click "Generate Preview" 
3. See beautiful metadata preview with image, title, description
4. View recent links below

### History (/history)
- View all generated link previews
- Delete individual links
- Clear entire history
- See statistics

### Settings (/settings)
- Switch between Light/Dark/System theme
- View app information
- Understand data privacy (all local storage)

---

## 🎨 UI Features

✅ **Fixed Sidebar** - Clean navigation with Dashboard, History, Settings
✅ **Top Header** - Search bar, theme toggle, user menu
✅ **Responsive Grid** - Cards adjust to screen size
✅ **Dark Mode** - Full theme support with smooth transitions
✅ **Animations** - Smooth Framer Motion transitions
✅ **Loading States** - Skeleton screens while fetching
✅ **No Overflow** - Clean, contained layout

---

## 🛠️ Tech Stack Highlights

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** for components
- **Framer Motion** for animations
- **Lucide Icons** for beautiful icons
- **next-themes** for dark mode

---

## 📱 Responsive Design

The application is optimized for:
- 15.6" laptop screens
- Larger desktop displays
- Fixed sidebar (256px width)
- Fluid content area
- Grid layouts adapt to viewport

---

## 💾 Data Storage

All data is stored **locally in your browser** using localStorage:
- No backend required
- No external API calls for storage
- Privacy-first approach
- Clear data anytime from History page

---

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (Windows)
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

### Clear Node Modules
```bash
rm -rf node_modules package-lock.json
npm install
```

### Clear Next.js Cache
```bash
rm -rf .next
npm run dev
```

---

## 🎬 Demo Usage

### Example URLs to Try:
- https://github.com
- https://vercel.com
- https://nextjs.org
- https://tailwindcss.com
- https://ui.shadcn.com

These sites have great Open Graph metadata!

---

## 📸 Screenshots

### Dashboard
- Clean hero section with title and description
- URL input with icon
- Generate button
- Preview card with image
- Recent links grid

### History Page
- Statistics card showing total links
- Grid of all saved previews
- Delete buttons on hover
- Clear all functionality

### Settings Page
- Theme switcher with 3 options
- App information
- Technology stack list
- Privacy information

---

## 🚀 Production Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify
```bash
# Build the app
npm run build

# Deploy the `.next` folder
```

---

## 📄 Project Structure

```
dock/
├── app/
│   ├── api/metadata/route.ts     # API endpoint for fetching metadata
│   ├── history/page.tsx          # History page
│   ├── settings/page.tsx         # Settings page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Dashboard
│   ├── globals.css               # Global styles
│   ├── loading.tsx               # Loading component
│   ├── error.tsx                 # Error boundary
│   └── not-found.tsx             # 404 page
├── components/
│   ├── layout/
│   │   ├── header.tsx            # Top header
│   │   └── sidebar.tsx           # Fixed sidebar
│   ├── providers/
│   │   └── theme-provider.tsx    # Theme context
│   ├── ui/                       # shadcn/ui components
│   └── link-preview-card.tsx     # Reusable preview card
├── lib/
│   ├── utils.ts                  # Utility functions
│   ├── types.ts                  # TypeScript interfaces
│   └── metadata.ts               # Metadata fetching logic
└── public/                       # Static assets
```

---

## 🎨 Customization

### Change Theme Colors
Edit `app/globals.css` and modify CSS variables:
```css
:root {
  --primary: oklch(...);
  --secondary: oklch(...);
  /* etc */
}
```

### Add New Menu Items
Edit `components/layout/sidebar.tsx`:
```tsx
const menuItems = [
  // Add your items here
]
```

---

## 🤝 Contributing

Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

---

## 📞 Support

For issues or questions:
1. Check this documentation
2. Review the code comments
3. Check Next.js 15 documentation
4. Check shadcn/ui documentation

---

**Built with ❤️ using modern web technologies**

Enjoy using DockTrack! 🚀
