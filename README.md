# DockTrack - AI-Powered Logistics Platform

A modern, professional SaaS website for an AI-powered logistics and supply chain management platform. Built with Next.js 15, Tailwind CSS, shadcn/ui, and Framer Motion.

## 🚀 Features

- **Modern Design**: Glassmorphism effects, gradient backgrounds, and smooth animations
- **Fully Responsive**: Mobile-first design that works beautifully on all devices
- **Optimized Performance**: Built with Next.js App Router for lightning-fast page loads
- **Accessible Components**: Using shadcn/ui for high-quality, accessible UI components
- **Smooth Animations**: Framer Motion for fluid page transitions and scroll effects

## 📦 Tech Stack

- **Framework**: Next.js 16.0.5 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.0
- **UI Components**: shadcn/ui (Button, Card, Input, Badge, Avatar, Separator)
- **Animations**: Framer Motion 11.17.0
- **Icons**: Lucide React
- **Fonts**: Inter (Google Fonts)

## 🎨 Design System

### Colors
- **Primary Navy**: `#0A1A2F` (Dark slate background)
- **Primary Blue**: `#3B82F6` (Accent color)
- **Gradients**: Custom hero and section gradients
- **Text**: Slate color palette (900, 700, 600, 300)

### Components
- Glassmorphism cards with backdrop blur
- Rounded corners (xl/2xl)
- Hover effects and transitions
- Floating elements and scroll animations

## 📄 Pages

1. **Home** (`/`)
   - Hero section with floating glass cards
   - Stats showcase (40% faster, 99.9% accuracy, 24/7 operations)
   - Features grid (6 key features)
   - Benefits section with alternating layouts
   - Testimonials from industry leaders
   - Pricing plans (Starter, Professional, Enterprise)
   - CTA sections

2. **Solutions** (`/solutions`)
   - 5 Industry solutions with detailed descriptions:
     - Ports & Maritime
     - Warehouse Operations
     - Mining Operations
     - Oil & Gas
     - Logistics & Transportation
   - Feature lists and benefits for each industry
   - Alternating image/content layouts

3. **Technology** (`/technology`)
   - 6 Technology categories:
     - Computer Vision
     - Machine Learning
     - Real-time Processing
     - Cloud Infrastructure
     - Data Analytics
     - Security & Compliance
   - Cloud architecture visualization
   - Technical specifications

4. **Industries** (`/industries`)
   - Comprehensive overview of all 5 industries
   - Visual cards with icons and images
   - Quick benefits and call-to-action links
   - Custom solutions CTA

5. **About** (`/about`)
   - Company mission and vision
   - 4 Core values (Innovation, Customer Success, Trust, Collaboration)
   - Key statistics (500+ clients, 25+ awards, 300% ROI, 45+ countries)
   - Leadership team (4 members with photos)

6. **Contact** (`/contact`)
   - Contact form (name, company, email, phone, message)
   - Contact information cards (email, phone, location)
   - Map placeholder
   - Demo scheduling CTA

## 🚦 Getting Started

### Prerequisites

- **Node.js**: 20.9.0 or higher
- **npm**: 10.x or higher

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd dock

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
dock/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── industries/
│   │   └── page.tsx
│   ├── solutions/
│   │   └── page.tsx
│   ├── technology/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── separator.tsx
│   ├── footer.tsx
│   └── navbar.tsx
├── lib/
│   └── utils.ts
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🎯 Key Features Breakdown

### Hero Section
- Full-screen gradient background
- Animated floating glass cards
- Dual CTAs (Schedule Demo, Watch Video)
- Three key value propositions with icons

### Navigation
- Sticky navbar with glassmorphism effect
- Smooth scroll behavior
- Mobile-responsive menu
- Active link highlighting

### Testimonials
- 3 customer testimonials
- Star ratings
- Company logos section
- Avatar images with fallbacks

### Pricing
- 3-tier pricing structure
- Feature comparison
- Popular plan badge
- Clear CTAs for each tier

### Footer
- 4-column layout (Company, Solutions, Resources, Legal)
- Newsletter subscription
- Key statistics
- Social media links

## 🔧 Customization

### Changing Colors

Edit `app/globals.css`:

```css
.hero-gradient {
  background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
}
```

### Adding New Pages

1. Create a new folder in `app/`
2. Add a `page.tsx` file
3. Update navigation in `components/navbar.tsx`

### Modifying Components

All shadcn/ui components are in `components/ui/` and can be customized directly.

## 📊 Performance Optimizations

- Next.js Image component for optimized images
- Font optimization with `next/font/google`
- Code splitting with App Router
- Lazy loading with viewport animations
- Static generation where possible

## 🌐 Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📝 Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_CONTACT_EMAIL=contact@yourdomain.com
```

## 🐛 Troubleshooting

### Node.js Version Issues

If you see errors about Node.js version:

```bash
nvm install 20
nvm use 20
```

### Build Errors

Clear cache and reinstall:

```bash
rm -rf .next node_modules
npm install
npm run build
```

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Framer Motion](https://www.framer.com/motion/)

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.

---

**Built with ❤️ using Next.js and modern web technologies**
