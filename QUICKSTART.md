# 🚀 Quick Start Guide - Secure Hotspot

## Installation Steps

### 1. Install Node Dependencies

```powershell
npm install
```

This will install all required packages including:
- React & React Native
- React Navigation
- AsyncStorage
- Testing libraries
- TypeScript & ESLint

### 2. Optional: Install Additional Libraries

Some libraries need to be installed manually if you want full functionality:

```powershell
# QR Code generation (recommended)
npm install react-native-qrcode-svg react-native-svg

# Clipboard support
npm install @react-native-clipboard/clipboard

# Share functionality
npm install react-native-share

# Secure random values
npm install react-native-get-random-values
```

### 3. Link Native Dependencies (if needed)

For React Native < 0.60:
```powershell
npx react-native link
```

For iOS (on macOS):
```powershell
cd ios ; pod install ; cd ..
```

## Running the App

### Development Mode (Recommended)

**Start Metro bundler:**
```powershell
npm start
```

**Run on Android:**
```powershell
npm run android
```

**Run on iOS (macOS only):**
```powershell
npm run ios
```

### Testing

**Run all tests:**
```powershell
npm test
```

**Run tests with coverage:**
```powershell
npm run test:coverage
```

**Watch mode (recommended during development):**
```powershell
npm run test:watch
```

### Code Quality

**Lint check:**
```powershell
npm run lint
```

**Auto-fix lint errors:**
```powershell
npm run lint:fix
```

**Format code:**
```powershell
npm run format
```

**Type checking:**
```powershell
npm run type-check
```

## Understanding Mock Mode

The app **starts in Mock Mode by default**. This is intentional and recommended for:

✅ **Development & Testing**
- Test all features without device permissions
- Works on any device/emulator
- No native module setup required
- Realistic simulated behavior

✅ **Demos & Presentations**
- Show full app functionality
- No risk of breaking real hotspot
- Predictable behavior

✅ **CI/CD Testing**
- Run automated tests
- No device-specific issues

### Disabling Mock Mode

1. Open the app
2. Go to Settings (⚙️ icon)
3. Toggle "Mock Mode" OFF
4. Note: Native hotspot control may not be available

## Project Structure Overview

```
src/
├── api/              # Native module wrappers
├── components/       # Reusable UI components
├── contexts/         # Global state management
├── hooks/            # Custom React hooks
├── native/           # Native module interfaces & mocks
├── screens/          # App screens
└── utils/            # Utilities (password, QR, storage)
```

## Key Files

- **App.tsx** - Main app entry point
- **navigation.tsx** - React Navigation setup
- **src/contexts/AppContext.tsx** - Global state
- **src/hooks/useHotspotManager.ts** - Hotspot logic
- **package.json** - Dependencies & scripts
- **tsconfig.json** - TypeScript configuration

## Common Commands

```powershell
# Install dependencies
npm install

# Start development
npm start

# Run Android
npm run android

# Run iOS (macOS)
npm run ios

# Run tests
npm test

# Fix code style
npm run lint:fix ; npm run format

# Build release (Android)
cd android ; ./gradlew assembleRelease

# Clear cache (if needed)
npm start -- --reset-cache
```

## Troubleshooting

### Metro bundler issues
```powershell
npm start -- --reset-cache
```

### Android build errors
```powershell
cd android ; ./gradlew clean ; cd ..
npm run android
```

### iOS build errors (macOS)
```powershell
cd ios ; pod deintegrate ; pod install ; cd ..
npm run ios
```

### TypeScript errors
```powershell
npm run type-check
```

### Test failures
```powershell
npm test -- --clearCache
npm test
```

## Development Workflow

1. **Make changes** to source files
2. **Run tests** to ensure functionality
3. **Lint & format** code
4. **Test on device/emulator**
5. **Commit with descriptive message**

## Next Steps

1. ✅ Install dependencies (`npm install`)
2. ✅ Run the app in Mock Mode (`npm start`, then `npm run android`)
3. ✅ Explore all features (Guest sessions, Trusted devices, Settings)
4. ✅ Run tests (`npm test`)
5. 🔧 (Optional) Implement native Android module for real hotspot control
6. 📱 (Optional) Add custom branding & styling
7. 🚀 Build release version for distribution

## Support & Documentation

- **README.md** - Full project documentation
- **systemprompt.md** - Development guidelines & architecture
- **GitHub Issues** - Report bugs or request features

## Commit Message Format

```
feat: add new feature
fix: resolve bug
docs: update documentation
test: add or modify tests
refactor: code improvements
style: formatting changes
chore: maintenance tasks
```

---

**Happy coding! 🎉**
