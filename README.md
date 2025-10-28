# Secure Hotspot 🔐📶

A React Native application for managing WiFi hotspot guest access with temporary passwords, QR code sharing, and automatic password rotation.

## 🌟 Features

- **Guest Session Management**: Generate temporary WiFi passwords for guest access
- **QR Code Sharing**: Share WiFi credentials via QR code for easy connection
- **Trusted Devices**: Maintain a list of permanently trusted devices
- **Auto-Rotation**: Automatically rotate hotspot password when guest sessions end
- **Session Logs**: Track all guest and trusted device sessions
- **Mock Mode**: Full demo mode for testing without real hotspot control
- **Privacy-First**: All data stored locally, no cloud dependencies

## 📱 Screenshots

_(Add screenshots here after building the app)_

## 🏗️ Architecture

### Tech Stack

- **Framework**: React Native (TypeScript)
- **Navigation**: React Navigation v6
- **State Management**: React Context + useReducer
- **Local Storage**: AsyncStorage
- **QR Generation**: react-native-qrcode-svg
- **Testing**: Jest + React Native Testing Library

### Project Structure

```
Securehotspot/
├── src/
│   ├── api/
│   │   └── nativeHotspot.ts          # Native module wrapper
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Button.tsx
│   │   ├── Toggle.tsx
│   │   ├── QRShare.tsx
│   │   └── DeviceList.tsx
│   ├── contexts/
│   │   └── AppContext.tsx            # Global state management
│   ├── hooks/
│   │   └── useHotspotManager.ts      # Hotspot control logic
│   ├── native/
│   │   ├── NativeHotspot.d.ts        # TypeScript definitions
│   │   └── NativeHotspotMock.ts      # Mock implementation
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── GuestCreateScreen.tsx
│   │   ├── TrustedDevicesScreen.tsx
│   │   ├── SessionLogScreen.tsx
│   │   └── SettingsScreen.tsx
│   └── utils/
│       ├── password.ts               # Secure password generation
│       ├── qr.ts                     # WiFi QR string formatting
│       ├── storage.ts                # AsyncStorage helpers
│       └── types.ts                  # TypeScript types
├── __tests__/
│   ├── password.test.ts
│   └── qr.test.ts
├── App.tsx
├── navigation.tsx
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- React Native development environment set up ([instructions](https://reactnative.dev/docs/environment-setup))
- For Android: Android Studio, Android SDK
- For iOS: Xcode (macOS only)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/secure-hotspot.git
cd Securehotspot
```

2. **Install dependencies**

```bash
npm install
```

3. **Install iOS pods** (macOS only)

```bash
cd ios && pod install && cd ..
```

### Running the App

#### Mock Mode (Recommended for Development)

The app starts in Mock Mode by default, which simulates hotspot control without requiring native permissions.

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

#### Testing

Run unit tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Generate coverage report:
```bash
npm run test:coverage
```

#### Linting & Formatting

```bash
npm run lint           # Check for lint errors
npm run lint:fix       # Fix lint errors
npm run format         # Format code with Prettier
npm run type-check     # TypeScript type checking
```

## 🎯 Mock Mode

Mock Mode is **enabled by default** and provides full app functionality without requiring native hotspot control:

- ✓ All UI flows work normally
- ✓ Password generation and QR codes work
- ✓ Session tracking works
- ✓ Simulated delays for realistic feel
- ✓ Works on any device/emulator

**To toggle Mock Mode:**
1. Open the app
2. Navigate to Settings (⚙️)
3. Toggle "Mock Mode"

## 🔧 Native Hotspot Control (Android)

> ⚠️ **Important**: Native hotspot control requires system-level permissions typically only available to system apps or apps signed with platform keys on Android 11+.

### Android Implementation Steps

1. **Create Native Module**

Create `android/app/src/main/java/com/securehotspot/NativeHotspotModule.java`:

```java
package com.securehotspot;

import android.content.Context;
import android.net.wifi.WifiManager;
import android.net.wifi.WifiConfiguration;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;

public class NativeHotspotModule extends ReactContextBaseJavaModule {
    NativeHotspotModule(ReactApplicationContext context) {
        super(context);
    }

    @Override
    public String getName() {
        return "NativeHotspot";
    }

    @ReactMethod
    public void isHotspotControlAvailable(Promise promise) {
        // Check if device supports programmatic hotspot control
        promise.resolve(false); // Default to false for safety
    }

    @ReactMethod
    public void getHotspotInfo(Promise promise) {
        // Implementation here
    }

    @ReactMethod
    public void setHotspotPassword(String password, Promise promise) {
        // Implementation here
    }

    // ... implement other methods
}
```

2. **Add Permissions to AndroidManifest.xml**

```xml
<manifest>
    <uses-permission android:name="android.permission.ACCESS_WIFI_STATE" />
    <uses-permission android:name="android.permission.CHANGE_WIFI_STATE" />
    <uses-permission android:name="android.permission.WRITE_SETTINGS" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    
    <!-- For Android 11+ (protected permission) -->
    <uses-permission 
        android:name="android.permission.NETWORK_SETTINGS"
        tools:ignore="ProtectedPermissions" />
</manifest>
```

3. **Register the Module**

In `MainApplication.java`:

```java
@Override
protected List<ReactPackage> getPackages() {
    return Arrays.<ReactPackage>asList(
        new MainReactPackage(),
        new NativeHotspotPackage()
    );
}
```

4. **Test on Real Device**

```bash
npm run android
```

### Fallback Strategy

When native control is unavailable, the app provides:
- Manual configuration instructions
- Copy-to-clipboard functionality
- "Open Hotspot Settings" button
- Clear step-by-step guidance

## 🍎 iOS Limitations

iOS **does not provide public APIs** for programmatic hotspot control. The app on iOS will:
- Always use Mock Mode for demonstration
- Show manual configuration instructions
- Allow QR code and password sharing
- Work for all non-control features

## 📚 Usage Guide

### Creating a Guest Session

1. Tap **"Create Guest Session"** from home screen
2. Set session duration (in minutes, 0 = unlimited)
3. Tap **"Generate Guest Session"**
4. Share the QR code with your guest
5. Guest scans QR code to connect automatically

### Managing Trusted Devices

1. Navigate to **"Trusted Devices"**
2. Tap **"+"** to add a device
3. Enter device name and MAC address (optional)
4. Remove devices by tapping the trash icon

### Viewing Session Log

1. Navigate to **"Session Log"**
2. View all past and active sessions
3. See session details, passwords, and duration

### Settings

- **Mock Mode**: Enable/disable simulated hotspot control
- **Auto-Rotate Password**: Automatically change password after sessions
- **Default TTL**: Set default session duration
- **Password Length**: Configure generated password length

## 🔐 Security Notes

1. **Password Generation**: Uses cryptographically secure random number generation
2. **Local Storage**: All data stored locally on device
3. **PIN Protection**: (Coming soon) Optional PIN lock for app access
4. **Encryption**: Session passwords encrypted at rest when PIN enabled
5. **No Cloud**: Zero cloud dependencies for maximum privacy

## 🧪 Testing

The project includes comprehensive unit tests for:
- Password generation and validation
- QR string formatting and parsing
- WiFi credential validation
- Mock hotspot module behavior
- State management reducers

Run all tests:
```bash
npm test
```

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

### Suggested commit message format:
```
feat: add session duration picker
fix: resolve QR code rendering issue
docs: update README with iOS instructions
test: add unit tests for password generator
```

## 📋 Roadmap

- [ ] SQLite database option for large session logs
- [ ] PIN protection with biometric unlock
- [ ] Data usage tracking per session
- [ ] Network statistics dashboard
- [ ] Export session logs (CSV, PDF)
- [ ] Multiple hotspot profiles
- [ ] Scheduled guest sessions
- [ ] Connected device management

## 🐛 Known Issues

1. **Android 11+**: System-level permissions required for programmatic hotspot control
2. **iOS**: No native hotspot control available via public APIs
3. **QR Code**: Requires installation of `react-native-qrcode-svg` (placeholder shown otherwise)
4. **Clipboard**: Requires `@react-native-clipboard/clipboard` installation

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details

## 👥 Authors

Secure Hotspot Team

## 🙏 Acknowledgments

- React Native community
- React Navigation team
- All open-source contributors

## 📞 Support

For issues, questions, or feature requests:
- Open an issue on GitHub
- Check existing issues for solutions
- Review the Mock Mode documentation

---

**Made with ❤️ using React Native and TypeScript**
