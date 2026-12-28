# chatAIapp

A mobile chat app built with [React Native](https://reactnative.dev) and TypeScript, for Android and iOS.

> **Status:** early development. The app currently shows a single "Hello, World!" screen that respects the device's safe areas and follows the system light/dark theme for the status bar. The chat features are not built yet.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React Native 0.89, React 19 |
| Language | TypeScript |
| Layout | `react-native-safe-area-context` |
| Bundler | Metro |
| Testing | Jest, `react-test-renderer` |
| Code quality | ESLint (`@react-native/eslint-config`), Prettier |
| iOS dependencies | CocoaPods (through Bundler) |

## Requirements

- Node.js **22.11 or later**
- A React Native development environment. Follow the official [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide.
- **Android:** Android Studio, Android SDK and an emulator or a device. The app targets API 37 and needs API 24 (Android 7.0) or later.
- **iOS (macOS only):** Xcode, Ruby 2.6.10 or later and Bundler.

## Getting started

### 1. Install dependencies

```sh
npm install
```

For iOS, also install the CocoaPods dependencies:

```sh
bundle install
cd ios && bundle exec pod install && cd ..
```

Run `bundle exec pod install` again whenever you add or update a native dependency.

### 2. Start Metro

```sh
npm start
```

### 3. Run the app

With Metro running, open a second terminal and run:

```sh
# Android
npm run android

# iOS
npm run ios
```

You can also open the `android/` folder in Android Studio or `ios/chatAIapp.xcodeproj` in Xcode and run the app from there.

Fast Refresh updates the app when you save a file. To reload it fully, press <kbd>R</kbd> twice on Android (or open the Dev Menu with <kbd>Ctrl</kbd> + <kbd>M</kbd>), or press <kbd>R</kbd> in the iOS Simulator.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Starts the Metro dev server |
| `npm run android` | Builds the app and runs it on Android |
| `npm run ios` | Builds the app and runs it on iOS |
| `npm test` | Runs the Jest tests |
| `npm run lint` | Checks the code with ESLint |
| `npm run ios:clear-prebuild-caches` | Deletes the React Native prebuild caches on macOS |

## Project structure

```
chatAIapp/
├── App.tsx                 # Root component (SafeAreaProvider, StatusBar, main screen)
├── index.js                # Entry point: registers the app with AppRegistry
├── app.json                # App name used for registration
│
├── assets/                 # Images, fonts and other static files
├── components/             # Reusable UI components (message bubbles, inputs, ...)
├── screens/                # App screens (chat, conversation list, settings, ...)
├── store/                  # App state (conversations, messages, settings)
├── utils/                  # Helpers and shared logic (formatting, API clients, ...)
│
├── __tests__/              # Jest tests
│   └── App.test.tsx        # Checks that the app renders
│
├── android/                # Native Android project
│   ├── app/
│   │   ├── build.gradle
│   │   └── src/main/
│   │       ├── AndroidManifest.xml
│   │       ├── java/com/chataiapp/   # MainActivity.kt, MainApplication.kt
│   │       └── res/                  # Launcher icons, strings, styles
│   ├── build.gradle
│   ├── settings.gradle
│   └── gradlew / gradlew.bat
│
├── ios/                    # Native iOS project
│   ├── Podfile
│   ├── chatAIapp/          # AppDelegate.swift, SceneDelegate.swift, Info.plist,
│   │                       # LaunchScreen.storyboard, Images.xcassets
│   └── chatAIapp.xcodeproj/
│
├── Gemfile                 # Ruby gems (CocoaPods) for iOS
├── .bundle/config          # Bundler settings (installs gems to vendor/bundle)
├── babel.config.js         # Babel config (@react-native/babel-preset)
├── metro.config.js         # Metro bundler config
├── jest.config.js          # Jest config (@react-native/jest-preset)
├── tsconfig.json           # TypeScript config
├── .eslintrc.js            # ESLint rules
├── .prettierrc.js          # Prettier formatting rules
├── .watchmanconfig         # Watchman file-watcher config
└── package.json            # Dependencies and npm scripts
```

The `assets/`, `components/`, `screens/`, `store/` and `utils/` folders are set up for the chat features and are empty for now. Git does not track empty folders, so add a file to each (or a `.gitkeep`) before committing if you want them in the repository.

### Environment variables

Nothing reads environment variables yet. When you add secrets such as AI API keys, put them in a `.env` file at the project root. `.gitignore` excludes `.env` and `.env.*`, but keeps `.env.example`, so you can commit an example file that lists the variable names without their values.

## Testing

```sh
npm test
```

The test in `__tests__/App.test.tsx` renders `<App />` and checks that it renders without errors.

## Troubleshooting

If the app does not build or run, see the React Native [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

## Learn more

- [React Native documentation](https://reactnative.dev/docs/getting-started)
- [TypeScript with React Native](https://reactnative.dev/docs/typescript)
- [Fast Refresh](https://reactnative.dev/docs/fast-refresh)
