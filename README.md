# Go Travel Safety - Smart Tourist Safety Monitoring System

A comprehensive frontend-only implementation of a Smart Tourist Safety Monitoring & Incident Response System with both web dashboard and mobile app.

## 📋 Project Overview

This project consists of two main components:
1. **Dashboard Web** - Next.js 15 web application for control room/police monitoring
2. **Tourist App** - React Native (Expo) mobile app for tourists

### Key Features

#### Web Dashboard
- 🗺️ Live map with real-time tourist location tracking
- 🚨 Panic alert monitoring and incident management
- 📊 Analytics dashboard with safety metrics
- 👤 Tourist detail panels with safety scores
- 🔄 Simulated real-time updates using Socket.IO

#### Mobile App
- 📱 Tourist location monitoring
- 🆘 Interactive panic button with countdown
- 📊 Dynamic safety score display
- 📍 Live location preview
- ℹ️ Safety tips and emergency contacts

## 🛠️ Tech Stack

### Web Dashboard
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Maps**: React Leaflet (OpenStreetMap)
- **Charts**: Recharts
- **Real-time**: Simulated Socket.IO events

### Mobile App
- **Framework**: React Native (Expo)
- **Navigation**: React Navigation
- **Location**: Expo Location (mocked)
- **Real-time**: Simulated Socket.IO events

## 📁 Project Structure

```
go-travel-safety/
├── dashboard-web/          # Next.js web dashboard
│   ├── app/
│   │   ├── login/         # Login page
│   │   ├── dashboard/     # Dashboard pages
│   │   │   ├── map/       # Live map view
│   │   │   ├── incidents/ # Incident management
│   │   │   └── analytics/ # Analytics dashboard
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/            # UI components
│   │   ├── LiveMap.tsx    # Map component
│   │   └── TouristPanel.tsx
│   ├── lib/
│   │   ├── types.ts       # TypeScript types
│   │   ├── utils.ts       # Utilities
│   │   └── socket.ts      # Mock socket service
│   └── mock/
│       └── data.ts        # Mock data generators
│
└── tourist-app/           # React Native mobile app
    ├── screens/
    │   ├── LoginScreen.tsx
    │   ├── HomeScreen.tsx
    │   ├── PanicScreen.tsx
    │   └── SafetyScreen.tsx
    ├── services/
    │   ├── location.ts    # Mock location service
    │   ├── socket.ts      # Mock socket service
    │   └── safety.ts      # Safety score calculator
    └── App.tsx
```

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18 or higher
- **npm** or **yarn**
- **Visual Studio Code** (recommended)
- **Expo Go** app (for mobile testing)

### Installation & Setup

#### 1. Web Dashboard

```bash
# Navigate to the dashboard directory
cd dashboard-web

# Install dependencies
npm install

# Start the development server
npm run dev
```

The web dashboard will be available at `http://localhost:3000`

**Login Credentials**: Any username/password with role selection (Control Room or Police)

#### 2. Mobile App

```bash
# Navigate to the mobile app directory
cd tourist-app

# Install dependencies
npm install

# Start Expo
npm start
```

**Testing Options**:
- Scan QR code with **Expo Go** app (iOS/Android)
- Press `w` to open in web browser
- Press `a` for Android emulator
- Press `i` for iOS simulator

## 📱 Usage Guide

### Web Dashboard

1. **Login**: 
   - Enter any username and password
   - Select role: Control Room or Police Officer
   - Click "Sign In"

2. **Live Map**:
   - View all tourists on the map
   - Click markers to see tourist details
   - Watch real-time location updates
   - Monitor panic alerts (red pulsing markers)

3. **Incidents**:
   - View pending, active, and resolved incidents
   - Accept pending incidents
   - Resolve active incidents

4. **Analytics**:
   - View safety metrics
   - Analyze tourist status distribution
   - Monitor incident trends

### Mobile App

1. **Login**:
   - Enter your name and phone number
   - Click "Start Monitoring"

2. **Home Screen**:
   - View current safety status
   - Monitor safety score (0-100)
   - See live location updates
   - Access emergency panic button

3. **Panic Alert**:
   - Press the large red SOS button
   - Confirm emergency alert
   - 10-second countdown before sending
   - Automatic notification to emergency services

4. **Safety Info**:
   - View safety tips
   - Access emergency contact numbers
   - Learn when to use SOS

## 🎨 Features Demonstration

### Real-time Simulation

The app simulates real-time behavior:
- Tourist locations update every 3-5 seconds
- Random panic events may trigger
- Safety scores fluctuate based on time and conditions
- Incident statuses update dynamically

### Mock Data

All data is generated locally:
- 16 mock tourists with different statuses
- Random locations around Coimbatore, Tamil Nadu
- Simulated incident history
- Dynamic safety scores

## 🔧 Configuration

### Web Dashboard Port
Default: `http://localhost:3000`

To change port:
```bash
npm run dev -- -p 3001
```

### Mobile App
Default Expo DevTools: `http://localhost:19002`

## 📦 Build for Production

### Web Dashboard

```bash
cd dashboard-web
npm run build
npm run start
```

### Mobile App

```bash
cd tourist-app

# For Android
expo build:android

# For iOS
expo build:ios
```

## 🎯 Demo Scenarios

### Scenario 1: Monitor Tourist Activity
1. Open web dashboard
2. Navigate to Live Map
3. Watch tourists move in real-time
4. Click on different markers to view details

### Scenario 2: Handle Emergency
1. Open mobile app on phone
2. Press SOS panic button
3. Confirm alert
4. Switch to web dashboard to see new panic alert
5. Accept and resolve the incident

### Scenario 3: Analyze Safety Data
1. Open web dashboard
2. Navigate to Analytics
3. Review safety metrics
4. Analyze incident patterns

## 🐛 Troubleshooting

### Web Dashboard Issues

**Port already in use:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

**Build errors:**
```bash
# Clear Next.js cache
rm -rf .next
npm install
npm run dev
```

### Mobile App Issues

**Metro bundler issues:**
```bash
# Clear Expo cache
expo start -c
```

**Dependencies not found:**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

## 📝 Important Notes

- This is a **frontend-only** implementation with **no backend**
- All data is **mocked** and **simulated**
- Real-time updates are **simulated** using intervals
- No actual emergency services are contacted
- Location permissions are **mocked** (no real GPS)

## 🔐 Security Note

This is a demonstration project. In a production environment, implement:
- Proper authentication and authorization
- Real backend API
- Encrypted communications
- Actual emergency service integrations
- Production-ready database
- Privacy compliance (GDPR, etc.)

## 🤝 Contributing

This is a demo project. Feel free to:
- Add more features
- Improve UI/UX
- Add animations
- Enhance mock data
- Add tests

## 📄 License

This project is for educational and demonstration purposes.

## 👨‍💻 Development

Built with ❤️ using:
- Next.js 15
- React Native (Expo)
- TypeScript
- Tailwind CSS
- React Leaflet
- Recharts

---

**Note**: This is a complete frontend demonstration. For production use, integrate with actual backend services, real-time databases, and emergency response systems.
