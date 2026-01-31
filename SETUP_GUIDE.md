# 🚀 Step-by-Step Setup Guide

## Complete Installation Instructions for Visual Studio Code

### Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js v18 or higher installed
- ✅ Visual Studio Code installed
- ✅ Terminal/Command Prompt access

To check Node.js version:
```bash
node --version
npm --version
```

If not installed, download from: https://nodejs.org/

---

## Part 1: Web Dashboard Setup

### Step 1: Open Project in VS Code

```bash
# Navigate to the project
cd path/to/go-travel-safety

# Open in VS Code
code .
```

### Step 2: Open Terminal in VS Code

- Press `` Ctrl+` `` (backtick) or
- Menu: Terminal → New Terminal

### Step 3: Install Dashboard Dependencies

```bash
# Navigate to dashboard folder
cd dashboard-web

# Install all dependencies (this may take 2-3 minutes)
npm install
```

**Expected output**: You'll see a progress bar installing packages

### Step 4: Start Development Server

```bash
# Start the Next.js development server
npm run dev
```

**Expected output**:
```
> dashboard-web@0.1.0 dev
> next dev

  ▲ Next.js 15.1.3
  - Local:        http://localhost:3000
  - Ready in 2.3s
```

### Step 5: Open in Browser

1. Open your web browser
2. Navigate to: `http://localhost:3000`
3. You should see the login page

### Step 6: Test the Dashboard

1. **Login**:
   - Username: `admin` (or any text)
   - Password: `password` (or any text)
   - Select Role: Control Room or Police
   - Click "Sign In"

2. **Explore Features**:
   - View live map with tourist markers
   - Click on markers to see details
   - Navigate to Incidents page
   - Check Analytics dashboard

**Keep this terminal running!** Don't close it or the web app will stop.

---

## Part 2: Mobile App Setup

### Step 1: Open New Terminal

In VS Code:
- Click the `+` icon in terminal panel, or
- Press `` Ctrl+Shift+` ``

### Step 2: Navigate to Mobile App

```bash
# From project root
cd tourist-app
```

### Step 3: Install Expo and Dependencies

```bash
# Install all dependencies
npm install
```

**This may take 3-5 minutes**

### Step 4: Start Expo Development Server

```bash
# Start Expo
npm start
```

**Expected output**:
```
Starting Metro Bundler
Metro waiting on exp://192.168.x.x:8081

› Metro waiting on exp://192.168.1.x:19000
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
```

### Step 5: Test Mobile App

**Option A: Using Expo Go (Recommended for beginners)**

1. Install **Expo Go** on your phone:
   - Android: [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)

2. Scan the QR code:
   - Android: Open Expo Go app → Scan QR code
   - iOS: Open Camera app → Point at QR code → Tap notification

**Option B: Using Web Browser**

Press `w` in the terminal to open in browser

**Option C: Using Android Emulator**

Press `a` (requires Android Studio installed)

**Option D: Using iOS Simulator**

Press `i` (requires Xcode installed, Mac only)

### Step 6: Test Mobile Features

1. **Login Screen**:
   - Enter name: `John Doe`
   - Enter phone: `+1234567890`
   - Click "Start Monitoring"

2. **Home Screen**:
   - View safety status
   - See live location
   - Check safety score

3. **Panic Button**:
   - Press the large red SOS button
   - Confirm alert
   - Watch countdown
   - See alert sent confirmation

4. **Safety Screen**:
   - Click "Safety Info"
   - Read safety tips
   - View emergency contacts

---

## Running Both Together

### Terminal Setup in VS Code

You should have **TWO terminals running**:

**Terminal 1** (Dashboard):
```
dashboard-web > npm run dev
```

**Terminal 2** (Mobile App):
```
tourist-app > npm start
```

### Testing Integration

1. **Web Dashboard** (Browser): `http://localhost:3000`
2. **Mobile App** (Phone/Emulator): Expo Go app
3. **Trigger panic on mobile** → Check web dashboard for alert

---

## Common Commands Reference

### Web Dashboard

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

### Mobile App

```bash
# Start Expo
npm start

# Start with cache clear
npm start -- --clear

# Start for Android
npm run android

# Start for iOS
npm run ios

# Start for web
npm run web
```

---

## Stopping the Servers

### Stop Web Dashboard
- In terminal, press `Ctrl+C`
- Type `y` to confirm

### Stop Mobile App
- In terminal, press `Ctrl+C`
- Metro bundler will stop

---

## File Structure Overview

```
go-travel-safety/
├── dashboard-web/              ← Web Dashboard
│   ├── app/
│   │   ├── login/             ← Login page
│   │   └── dashboard/         ← Main dashboard
│   ├── components/            ← UI components
│   └── package.json           ← Dependencies
│
└── tourist-app/               ← Mobile App
    ├── screens/               ← App screens
    ├── services/              ← Business logic
    └── package.json           ← Dependencies
```

---

## Troubleshooting

### Problem: Port 3000 already in use

**Solution**:
```bash
# Option 1: Use different port
npm run dev -- -p 3001

# Option 2: Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Option 2: Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Problem: npm install fails

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Problem: Expo QR code not scanning

**Solution**:
- Make sure phone and computer are on same WiFi
- Try pressing `w` to open in web browser
- Try `expo start --tunnel`

### Problem: Module not found errors

**Solution**:
```bash
# Restart development server
# Press Ctrl+C to stop
npm run dev
```

### Problem: White screen on mobile app

**Solution**:
```bash
# Clear Expo cache
expo start -c
```

---

## Next Steps

1. ✅ Both servers running
2. ✅ Web dashboard accessible
3. ✅ Mobile app working
4. 🎯 Explore all features
5. 🎯 Customize and extend

---

## Quick Start Script

Create a file `start-all.sh`:

```bash
#!/bin/bash

# Start web dashboard
cd dashboard-web && npm run dev &

# Start mobile app
cd tourist-app && npm start &

echo "Both servers starting..."
echo "Web: http://localhost:3000"
echo "Mobile: Check terminal for QR code"
```

Make executable:
```bash
chmod +x start-all.sh
./start-all.sh
```

---

## VS Code Extensions (Recommended)

Install these for better development experience:

1. **ES7+ React/Redux/React-Native snippets**
2. **Tailwind CSS IntelliSense**
3. **ESLint**
4. **Prettier - Code formatter**
5. **Path Intellisense**

---

## Support

If you encounter issues:

1. Check the error message in terminal
2. Google the error message
3. Clear cache and restart
4. Reinstall dependencies
5. Check Node.js version compatibility

---

**You're all set! Happy coding! 🚀**
