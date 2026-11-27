# 📂 DockTrack - Complete Folder Structure

```
dock/
│
├── 📁 app/                                    # Next.js App Router (Pages & Routes)
│   ├── 📁 api/                                # API Routes
│   │   └── 📁 metadata/
│   │       └── route.ts                       # POST endpoint for metadata fetching
│   │
│   ├── 📁 history/                            # History page route
│   │   └── page.tsx                           # History page component
│   │
│   ├── 📁 settings/                           # Settings page route
│   │   └── page.tsx                           # Settings page component
│   │
│   ├── error.tsx                              # Error boundary component
│   ├── favicon.ico                            # App favicon
│   ├── globals.css                            # Global styles (Tailwind + CSS vars)
│   ├── layout.tsx                             # Root layout (Sidebar + Header wrapper)
│   ├── loading.tsx                            # Global loading component
│   ├── not-found.tsx                          # 404 page
│   └── page.tsx                               # Dashboard homepage
│
├── 📁 components/                             # React Components
│   ├── 📁 layout/                             # Layout components
│   │   ├── header.tsx                         # Top header (search, theme, user menu)
│   │   └── sidebar.tsx                        # Fixed sidebar navigation
│   │
│   ├── 📁 providers/                          # Context providers
│   │   └── theme-provider.tsx                 # Theme context (next-themes)
│   │
│   ├── 📁 ui/                                 # shadcn/ui components
│   │   ├── avatar.tsx                         # Avatar component
│   │   ├── badge.tsx                          # Badge component
│   │   ├── button.tsx                         # Button component
│   │   ├── card.tsx                           # Card component
│   │   ├── dropdown-menu.tsx                  # Dropdown menu component
│   │   ├── input.tsx                          # Input component
│   │   ├── separator.tsx                      # Separator component
│   │   └── skeleton.tsx                       # Skeleton loader component
│   │
│   └── link-preview-card.tsx                  # Reusable link preview card
│
├── 📁 lib/                                    # Utilities & Helpers
│   ├── metadata.ts                            # Metadata fetching functions
│   ├── types.ts                               # TypeScript interfaces
│   └── utils.ts                               # Utility functions (cn, etc)
│
├── 📁 public/                                 # Static assets
│   ├── next.svg                               # Next.js logo
│   └── vercel.svg                             # Vercel logo
│
├── 📁 node_modules/                           # Dependencies (auto-generated)
│
├── .env.example                               # Environment variables template
├── .gitignore                                 # Git ignore rules
├── CHECKLIST.md                               # Implementation checklist
├── components.json                            # shadcn/ui configuration
├── eslint.config.mjs                          # ESLint configuration
├── next-env.d.ts                              # Next.js types (auto-generated)
├── next.config.ts                             # Next.js configuration
├── package-lock.json                          # Dependency lock file
├── package.json                               # Project dependencies & scripts
├── postcss.config.mjs                         # PostCSS configuration
├── PROJECT_COMPLETE.md                        # Project summary
├── QUICKSTART.md                              # Quick start guide
├── README.md                                  # Main documentation
├── tsconfig.json                              # TypeScript configuration
└── USAGE.md                                   # Usage instructions
```

---

## 📄 File Descriptions

### 🟦 App Directory (`app/`)

#### **page.tsx** (Dashboard)
- Main landing page
- URL input field
- Preview generation
- Recent links grid
- Hero section with animations

#### **layout.tsx** (Root Layout)
- Wraps all pages
- Includes Sidebar component
- Includes Header component
- Theme provider setup
- Global font configuration

#### **history/page.tsx** (History Page)
- Displays all saved links
- Statistics card
- Delete functionality
- Clear all button
- Grid layout

#### **settings/page.tsx** (Settings Page)
- Theme switcher
- App information
- Technology stack
- Privacy details
- Version display

#### **api/metadata/route.ts** (API Endpoint)
- POST endpoint for metadata
- Fetches URL content
- Extracts Open Graph tags
- Returns structured data
- Error handling

#### **error.tsx** (Error Boundary)
- Catches runtime errors
- Displays error message
- Try again button
- Framer Motion animation

#### **loading.tsx** (Loading State)
- Skeleton loaders
- Displayed while pages load
- Matches page layout

#### **not-found.tsx** (404 Page)
- 404 error page
- Go to Dashboard button
- Clean design

#### **globals.css** (Global Styles)
- Tailwind imports
- CSS variables for theming
- Light/dark mode colors
- Custom properties

---

### 🟩 Components Directory (`components/`)

#### **layout/header.tsx** (Header)
- Search input field
- Theme toggle button
- User avatar with dropdown
- Settings link
- Logout option

#### **layout/sidebar.tsx** (Sidebar)
- App logo with icon
- Version badge
- Navigation menu
- Active route highlighting
- Footer with copyright

#### **providers/theme-provider.tsx** (Theme Provider)
- Wraps next-themes provider
- Enables theme switching
- System preference detection

#### **ui/** (shadcn/ui Components)
All pre-built, accessible components from shadcn/ui:
- Buttons, Cards, Inputs
- Avatars, Badges, Skeletons
- Dropdown menus, Separators
- Fully customizable with Tailwind

#### **link-preview-card.tsx** (Preview Card)
- Displays link metadata
- Image preview
- Title and description
- Favicon
- Visit link button
- Loading skeleton state

---

### 🟨 Lib Directory (`lib/`)

#### **metadata.ts** (Metadata Functions)
- `fetchLinkMetadata()` - Fetches URL metadata via API
- `saveToLocalStorage()` - Saves data to localStorage
- `getFromLocalStorage()` - Retrieves data from localStorage

#### **types.ts** (TypeScript Types)
- `LinkMetadata` interface
- `RecentLink` interface
- Other shared types

#### **utils.ts** (Utility Functions)
- `cn()` - Class name merging utility
- Other helper functions

---

### 🟪 Configuration Files

#### **components.json**
- shadcn/ui configuration
- Component paths
- Style preferences
- Tailwind config reference

#### **next.config.ts**
- Next.js configuration
- Build settings
- Image optimization
- Experimental features

#### **tsconfig.json**
- TypeScript configuration
- Compiler options
- Path aliases (@/*)
- Strict mode settings

#### **eslint.config.mjs**
- ESLint rules
- Next.js recommended config
- Code quality standards

#### **postcss.config.mjs**
- PostCSS plugins
- Tailwind CSS integration

#### **package.json**
- Project metadata
- Dependencies list
- Scripts (dev, build, start)
- Version info

---

### 📚 Documentation Files

#### **README.md**
- Project overview
- Features list
- Tech stack
- Installation instructions
- Usage guide

#### **QUICKSTART.md**
- Quick start guide
- Node.js upgrade instructions
- Troubleshooting
- Example URLs to test
- Deployment guide

#### **PROJECT_COMPLETE.md**
- Comprehensive project summary
- All features implemented
- Complete structure
- Dependencies
- Next steps

#### **CHECKLIST.md**
- Implementation checklist
- All features checked off
- Testing checklist
- Deployment checklist
- Future enhancements

#### **USAGE.md**
- Simple usage instructions
- Quick reference

---

## 📊 Statistics

### Lines of Code (Estimated)
- Components: ~1,200 lines
- Pages: ~800 lines
- API Routes: ~150 lines
- Utilities: ~200 lines
- Styles: ~150 lines
- **Total: ~2,500 lines**

### File Count
- TypeScript files: 20+
- CSS files: 1
- Config files: 6
- Documentation files: 5
- **Total: 32+ files**

### Components
- Layout components: 2
- Page components: 3
- UI components: 9
- Utility components: 3
- **Total: 17 components**

---

## 🎨 Component Hierarchy

```
App
└── ThemeProvider
    └── Layout (Sidebar + Main)
        ├── Sidebar
        │   ├── Logo
        │   ├── Badge
        │   └── Navigation Links
        │
        └── Main
            ├── Header
            │   ├── Search Input
            │   ├── Theme Toggle
            │   └── User Dropdown
            │       ├── Avatar
            │       └── Menu Items
            │
            └── Content Area
                └── Page (Dashboard/History/Settings)
                    ├── Cards
                    ├── Buttons
                    ├── Inputs
                    └── LinkPreviewCards
```

---

## 🔄 Data Flow

```
User Input (URL)
    ↓
Dashboard Component
    ↓
fetchLinkMetadata()
    ↓
/api/metadata
    ↓
Fetch URL & Parse HTML
    ↓
Extract Metadata
    ↓
Return to Client
    ↓
Display Preview
    ↓
Save to localStorage
    ↓
Update Recent Links
```

---

## 🎯 Key Directories Explained

### `app/` - The Heart of Next.js 15
- File-based routing
- Server & client components
- API routes
- Layouts and templates

### `components/` - Reusable UI
- Layout components (sidebar, header)
- Feature components (preview cards)
- Base UI components (buttons, inputs)

### `lib/` - Business Logic
- Data fetching
- Type definitions
- Utility functions
- Helper methods

### `public/` - Static Assets
- Images
- Favicons
- SVGs
- Fonts (if any)

---

## 🚀 Quick Navigation

**Want to modify:**

- **Colors?** → `app/globals.css` (CSS variables)
- **Navigation?** → `components/layout/sidebar.tsx`
- **Header?** → `components/layout/header.tsx`
- **Dashboard?** → `app/page.tsx`
- **History?** → `app/history/page.tsx`
- **Settings?** → `app/settings/page.tsx`
- **Preview Card?** → `components/link-preview-card.tsx`
- **Metadata Fetching?** → `app/api/metadata/route.ts`
- **Types?** → `lib/types.ts`
- **Utilities?** → `lib/utils.ts`

---

## 📦 Dependencies Overview

### Production Dependencies
- next, react, react-dom (Core)
- lucide-react (Icons)
- framer-motion (Animations)
- next-themes (Theme switching)
- @radix-ui/* (UI primitives via shadcn)
- class-variance-authority (Component variants)
- clsx, tailwind-merge (Class utilities)

### Development Dependencies
- typescript (Type checking)
- @types/* (Type definitions)
- eslint (Linting)
- tailwindcss (Styling)

---

**This structure represents a modern, production-ready Next.js 15 application!** 🎉
