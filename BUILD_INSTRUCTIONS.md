# Building the Real App with Native Hotspot Control

## Prerequisites

### 1. Install Java Development Kit (JDK)
- Download JDK 17 from: https://adoptium.net/
- Install it
- Add to PATH (the installer usually does this automatically)
- Verify installation:
  ```
  java -version
  ```

### 2. Install Android Studio
- Download from: https://developer.android.com/studio
- During installation, make sure to install:
  - Android SDK
  - Android SDK Platform
  - Android Virtual Device (optional, for emulator)
  
### 3. Set Environment Variables
Add these to your Windows environment variables:
- `JAVA_HOME` = Path to your JDK (e.g., `C:\Program Files\Eclipse Adoptium\jdk-17.0.x`)
- `ANDROID_HOME` = Path to Android SDK (e.g., `C:\Users\YourName\AppData\Local\Android\Sdk`)

## Building the APK

Once you have the prerequisites installed:

### Option 1: Build APK via Command Line
```powershell
cd android
.\gradlew assembleDebug
```
The APK will be at: `android\app\build\outputs\apk\debug\app-debug.apk`

### Option 2: Build via Android Studio
1. Open the `android` folder in Android Studio
2. Wait for Gradle sync to complete
3. Go to Build → Build Bundle(s) / APK(s) → Build APK(s)
4. Find the APK in the same location as above

## Installing on Your Phone

### Via USB:
1. Enable Developer Options on your phone:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times
   
2. Enable USB Debugging:
   - Go to Settings → Developer Options
   - Enable "USB Debugging"
   
3. Connect phone to PC via USB

4. Install APK:
```powershell
cd android
.\gradlew installDebug
```

### Via File Transfer:
1. Copy the APK file from `android\app\build\outputs\apk\debug\app-debug.apk`
2. Transfer to your phone (USB, email, cloud storage, etc.)
3. Open the APK on your phone and install it
4. You may need to allow "Install from Unknown Sources"

## Testing Real Hotspot Features

Once installed, the app will:
- ✅ Actually control your mobile hotspot
- ✅ Read real hotspot status
- ✅ Change the actual hotspot password
- ✅ Show real connected devices
- ✅ Generate QR codes with real credentials

**Note:** On Android 8.0+, some features may be limited due to system restrictions. The app will prompt you to enable hotspot manually in Settings when needed.

## Quick Test Without Building

If you want to test first in Expo Go (mock mode):
```powershell
npx expo start
```
Scan QR code with Expo Go app - all features work in mock mode.

## Troubleshooting

### "No Java compiler found"
- Install JDK 17 from https://adoptium.net/
- Set JAVA_HOME environment variable

### "SDK location not found"
- Install Android Studio
- Set ANDROID_HOME environment variable

### "Failed to install APK"
- Enable USB Debugging on your phone
- Accept the USB debugging prompt on your phone
- Try: `adb devices` to verify connection

### Build takes too long
- First build can take 10-15 minutes
- Subsequent builds are much faster
- Make sure you have good internet for downloading dependencies
