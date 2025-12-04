# GuardX AI - Mobile Security App Prototype

A React Native mobile application prototype built with Expo, featuring AI-powered threat detection, network monitoring, and comprehensive security features.

## 🚀 Quick Start

### Prerequisites
- Node.js installed
- Expo Go app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation & Running

```bash
# Install dependencies
npm install

# Start the development server
npx expo start
```

Then scan the QR code with your phone to load the app.

## 📱 Features

- **Onboarding Flow**: AI-powered threat detection introduction
- **Authentication**: Secure login with biometric support UI
- **Dashboard**: Real-time safety score and AI insights
- **Threat Scanner**: Detect malware, keyloggers, and security risks
- **Network Monitor**: Live network traffic analysis
- **Family Safety**: Parental controls and child device monitoring
- **App Permissions**: AI-powered app behavior analysis
- **Settings**: Account and security preferences

## 🎨 Design

- Dark mode theme optimized for security apps
- Modern glassmorphic UI components
- Smooth animations and transitions
- Professional gradient effects

## 📂 Project Structure

```
GuardxAI/
├── App.js                  # Main navigation container
├── src/
│   ├── constants/
│   │   └── colors.js      # Theme colors
│   └── screens/
│       ├── OnboardingScreen.js
│       ├── LoginScreen.js
│       ├── HomeDashboard.js
│       ├── ScanResultsScreen.js
│       ├── NetworkScreen.js
│       ├── FamilyScreen.js
│       ├── SettingsScreen.js
│       ├── PermissionsScreen.js
│       └── ScreenAlertOverlay.js
├── assets/                 # Images and icons
└── DEMO_GUIDE.md          # Presentation guide
```

## 🛠️ Tech Stack

- **Framework**: React Native + Expo
- **Navigation**: React Navigation
- **UI**: Custom components with StyleSheet
- **Icons**: Expo Vector Icons (Ionicons)
- **Gradients**: expo-linear-gradient

## 📖 Documentation

- [Walkthrough](../brain/walkthrough.md) - Comprehensive implementation guide
- [Demo Guide](./DEMO_GUIDE.md) - Quick reference for presentations

## 🎯 Navigation Flow

```
Onboarding → Login → Home Dashboard
                      ├── Scan Results
                      ├── Network Monitor
                      ├── Family Safety
                      ├── Settings
                      ├── Permissions
                      └── Alert Overlay
```

## 🔧 Available Commands

```bash
# Start development server
npx expo start

# Start with cache cleared
npx expo start -c

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios

# Run on web
npx expo start --web
```

## 📄 License

This is a prototype application for presentation purposes.

---

**Built for tomorrow's presentation** 🎉
