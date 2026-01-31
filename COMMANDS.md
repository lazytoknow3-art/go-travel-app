# ⚡ Quick Command Reference

## Essential Commands

### Initial Setup

```bash
# Clone or navigate to project
cd go-travel-safety

# Open in VS Code
code .
```

---

## Web Dashboard Commands

### Installation & Running

```bash
# Navigate to dashboard
cd dashboard-web

# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Run with different port
npm run dev -- -p 3001
```

### URLs
- Development: `http://localhost:3000`
- Login: `http://localhost:3000/login`
- Map: `http://localhost:3000/dashboard/map`
- Incidents: `http://localhost:3000/dashboard/incidents`
- Analytics: `http://localhost:3000/dashboard/analytics`

---

## Mobile App Commands

### Installation & Running

```bash
# Navigate to app
cd tourist-app

# Install dependencies (first time only)
npm install

# Start Expo (interactive menu)
npm start

# Clear cache and start
npm start -- --clear

# Direct platform launches
npm run android    # Android emulator
npm run ios        # iOS simulator
npm run web        # Web browser
```

### Expo Interactive Commands

When `npm start` is running, press:
- `w` - Open in web browser
- `a` - Open Android emulator
- `i` - Open iOS simulator  
- `r` - Reload app
- `m` - Toggle menu
- `c` - Clear cache
- `?` - Show all commands
- `Ctrl+C` - Stop server

---

## Running Both Simultaneously

### Option 1: Two Terminals in VS Code

**Terminal 1:**
```bash
cd dashboard-web
npm run dev
```

**Terminal 2:**
```bash
cd tourist-app
npm start
```

### Option 2: Using npm-run-all (if installed)

```bash
# From project root
npm-run-all --parallel web:dev mobile:dev
```

---

## Common Tasks

### Clear Everything and Restart

**Web Dashboard:**
```bash
cd dashboard-web
rm -rf node_modules .next package-lock.json
npm install
npm run dev
```

**Mobile App:**
```bash
cd tourist-app
rm -rf node_modules package-lock.json
npm install
expo start -c
```

### Update Dependencies

```bash
# Check for updates
npm outdated

# Update all dependencies
npm update

# Update specific package
npm install package-name@latest
```

### Fix Common Issues

**Port in use:**
```bash
# Mac/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Clear npm cache:**
```bash
npm cache clean --force
```

**Verify npm installation:**
```bash
npm doctor
```

---

## Package Management

### Install New Package

**Web Dashboard:**
```bash
cd dashboard-web
npm install package-name
npm install -D package-name  # Dev dependency
```

**Mobile App:**
```bash
cd tourist-app
npm install package-name
expo install package-name     # Expo compatible version
```

### Remove Package

```bash
npm uninstall package-name
```

---

## Development Workflow

### 1. Start New Day
```bash
# Open project
cd go-travel-safety
code .

# Start web dashboard (Terminal 1)
cd dashboard-web && npm run dev

# Start mobile app (Terminal 2)  
cd tourist-app && npm start
```

### 2. Make Changes
- Edit files in VS Code
- Save files (Ctrl+S)
- Changes auto-reload

### 3. End of Day
```bash
# Stop servers
Ctrl+C in each terminal

# Optional: Close VS Code
```

---

## Git Commands (if using version control)

```bash
# Check status
git status

# Add changes
git add .

# Commit changes
git commit -m "Your message"

# Push to remote
git push origin main
```

---

## Testing & Debugging

### Web Dashboard

```bash
# Check for TypeScript errors
npx tsc --noEmit

# Run linter
npm run lint

# Fix linting issues
npm run lint -- --fix
```

### Mobile App

```bash
# View logs
npx react-native log-android  # Android
npx react-native log-ios      # iOS

# Debug in browser
# Press 'w' when Expo is running
```

---

## Production Build

### Web Dashboard

```bash
cd dashboard-web

# Build
npm run build

# Test production build locally
npm start

# Deploy to Vercel
vercel deploy
```

### Mobile App

```bash
cd tourist-app

# Create build
eas build --platform android
eas build --platform ios

# Or classic build
expo build:android
expo build:ios
```

---

## Useful npm Scripts

### Check what scripts are available

```bash
npm run
```

### Web Dashboard Scripts
```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

### Mobile App Scripts
```json
{
  "start": "expo start",
  "android": "expo start --android",
  "ios": "expo start --ios",
  "web": "expo start --web"
}
```

---

## Environment Variables

### Web Dashboard (.env.local)

```bash
# Create file
touch dashboard-web/.env.local

# Add variables
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Mobile App (app.json)

Edit `tourist-app/app.json` for configuration

---

## Performance & Optimization

### Analyze bundle size

```bash
cd dashboard-web
npm run build
# Check .next/analyze
```

### Check for security vulnerabilities

```bash
npm audit
npm audit fix
```

---

## Quick Troubleshooting

| Problem | Command |
|---------|---------|
| Port in use | `lsof -ti:3000 \| xargs kill -9` |
| Cache issues | `rm -rf .next node_modules && npm i` |
| Package errors | `npm cache clean --force && npm i` |
| Expo cache | `expo start -c` |
| Type errors | `npx tsc --noEmit` |

---

## Keyboard Shortcuts in VS Code

| Action | Shortcut |
|--------|----------|
| Open terminal | `` Ctrl+` `` |
| New terminal | `` Ctrl+Shift+` `` |
| Split terminal | `Ctrl+\` |
| Close terminal | `Ctrl+D` |
| Toggle sidebar | `Ctrl+B` |
| Quick open file | `Ctrl+P` |
| Command palette | `Ctrl+Shift+P` |

---

## Monitoring & Logs

### Web Dashboard
- Browser DevTools: `F12` or `Ctrl+Shift+I`
- Network tab: Check API calls
- Console tab: Check errors

### Mobile App
- Expo DevTools: Opens automatically
- Console logs: Visible in terminal
- Remote debugging: Shake device → Debug

---

## Backup & Restore

### Backup project
```bash
# From project root
tar -czf go-travel-safety-backup.tar.gz go-travel-safety/
```

### Restore project
```bash
tar -xzf go-travel-safety-backup.tar.gz
cd go-travel-safety/dashboard-web && npm i
cd ../tourist-app && npm i
```

---

## Getting Help

```bash
# npm help
npm help

# Next.js help
npx next --help

# Expo help
expo --help

# Check versions
node --version
npm --version
expo --version
```

---

## One-Line Quick Starts

**Web only:**
```bash
cd dashboard-web && npm i && npm run dev
```

**Mobile only:**
```bash
cd tourist-app && npm i && npm start
```

**Both (requires bash):**
```bash
cd dashboard-web && npm i && npm run dev & cd ../tourist-app && npm i && npm start
```

---

**Keep this file handy for quick reference! 📚**
