# 🔧 Node.js Upgrade Guide for DockTrack

## Current Issue
```
You are using Node.js 18.18.2. For Next.js, Node.js version ">=20.9.0" is required.
```

---

## ✅ Solution: Upgrade Node.js

### Option 1: Using NVM for Windows (Recommended)

#### Step 1: Install NVM for Windows
1. Download from: https://github.com/coreybutler/nvm-windows/releases
2. Download `nvm-setup.exe` (latest version)
3. Run the installer
4. Follow the installation wizard

#### Step 2: Install Node.js 20
```powershell
# Install Node.js 20 LTS
nvm install 20

# Use Node.js 20
nvm use 20

# Verify the version
node --version
# Should show: v20.x.x
```

#### Step 3: Run DockTrack
```powershell
# Navigate to project directory
cd D:\Computer_Vision\dock

# Run development server
npm run dev
```

---

### Option 2: Direct Installation

#### Step 1: Download Node.js 20
1. Visit: https://nodejs.org/
2. Download "20.x.x LTS" (Recommended For Most Users)
3. Run the installer
4. Accept all defaults

#### Step 2: Verify Installation
```powershell
# Close and reopen PowerShell
node --version
# Should show: v20.x.x

npm --version
# Should show: 10.x.x or higher
```

#### Step 3: Reinstall Dependencies (Optional but Recommended)
```powershell
cd D:\Computer_Vision\dock

# Remove old node_modules
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Reinstall with Node 20
npm install
```

#### Step 4: Run DockTrack
```powershell
npm run dev
```

---

### Option 3: Using Volta (Alternative Package Manager)

Volta automatically manages Node.js versions per project.

#### Step 1: Install Volta
```powershell
# Download from: https://volta.sh/
# Or use installer from: https://github.com/volta-cli/volta/releases
```

#### Step 2: Install and Pin Node.js 20
```powershell
# Install Node.js 20
volta install node@20

# Pin it to this project
volta pin node@20

# Verify
node --version
```

---

## 🚀 Quick Test After Upgrade

```powershell
# Verify Node.js version
node --version
# Expected: v20.x.x

# Verify npm version
npm --version
# Expected: 10.x.x

# Clean install (recommended)
npm ci

# Start development server
npm run dev
```

You should see:
```
  ▲ Next.js 16.0.5
  - Local:        http://localhost:3000

 ✓ Starting...
 ✓ Ready in 2.5s
```

---

## 🎯 After Successful Upgrade

### 1. Open Browser
Navigate to: **http://localhost:3000**

### 2. Test Features
- ✅ Enter a URL in the dashboard
- ✅ Click "Generate Preview"
- ✅ View the preview card
- ✅ Check recent links
- ✅ Navigate to History page
- ✅ Navigate to Settings page
- ✅ Toggle dark/light theme

### 3. Try These Test URLs
```
https://github.com
https://vercel.com
https://nextjs.org
https://tailwindcss.com
https://ui.shadcn.com
```

---

## 🐛 Troubleshooting

### Issue: "nvm: command not found"
**Solution:** Close and reopen PowerShell after installing NVM

### Issue: Port 3000 already in use
**Solution:**
```powershell
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

### Issue: Module not found errors
**Solution:**
```powershell
# Clean reinstall
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
```

### Issue: Build fails with type errors
**Solution:**
```powershell
# Clear Next.js cache
Remove-Item -Recurse -Force .next

# Rebuild
npm run dev
```

---

## 📊 Version Requirements

| Package | Minimum Version | Your Version | Status |
|---------|----------------|--------------|--------|
| Node.js | 20.9.0 | 18.18.2 | ❌ Need Upgrade |
| npm | 10.0.0 | 9.8.1 | ⚠️ Will update with Node |
| Next.js | 16.0.5 | 16.0.5 | ✅ Installed |

---

## 🔄 NVM Commands Reference

```powershell
# List installed versions
nvm list

# List available versions
nvm list available

# Install specific version
nvm install 20.11.0

# Use specific version
nvm use 20.11.0

# Set default version
nvm alias default 20

# Check current version
nvm current

# Uninstall a version
nvm uninstall 18.18.2
```

---

## ⚡ Quick Copy-Paste Solution

### If you have NVM installed:
```powershell
nvm install 20
nvm use 20
cd D:\Computer_Vision\dock
npm run dev
```

### If you don't have NVM:
1. Download Node.js 20 from: https://nodejs.org/
2. Install it
3. Reopen PowerShell
4. Run:
```powershell
cd D:\Computer_Vision\dock
npm run dev
```

---

## 🎉 Success Indicators

After running `npm run dev`, you should see:

```
  ▲ Next.js 16.0.5
  - Local:        http://localhost:3000
  - Environments: .env

 ✓ Starting...
 ✓ Ready in 2.5s
 ○ Compiling / ...
 ✓ Compiled / in 3.2s
```

Then visit **http://localhost:3000** in your browser!

---

## 🌐 Browser Compatibility

Once running, DockTrack works with:
- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Brave (Latest)

---

## 📝 Notes

- **Node.js 20 LTS** is recommended for stability
- **Node.js 22** (Current) also works
- Upgrading Node.js won't affect other projects
- NVM allows switching between versions easily
- npm will be upgraded automatically with Node.js

---

## 🆘 Still Having Issues?

### Check Node.js Installation:
```powershell
where.exe node
# Should show: C:\Program Files\nodejs\node.exe
# or NVM path
```

### Check npm Installation:
```powershell
where.exe npm
# Should be in same directory as node
```

### Environment Variables:
Make sure `C:\Program Files\nodejs` is in your PATH

---

## 🎓 Why Node.js 20?

- Next.js 16 requires modern JavaScript features
- Better performance and security
- Long-term support (LTS)
- Required for React 19
- Industry standard for 2025

---

## ✅ Checklist

After upgrading, verify:
- [ ] `node --version` shows 20.x.x or higher
- [ ] `npm --version` shows 10.x.x or higher
- [ ] `npm run dev` starts without errors
- [ ] http://localhost:3000 loads
- [ ] Can generate link previews
- [ ] Theme toggle works
- [ ] All pages accessible

---

**Once you upgrade Node.js, DockTrack will run perfectly! 🚀**

For any questions, refer to:
- **QUICKSTART.md** - Quick start guide
- **README.md** - Main documentation
- **PROJECT_COMPLETE.md** - Project overview

Good luck! 🎉
