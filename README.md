# chatAIapp

A mobile chat app built with [React Native](https://reactnative.dev) and TypeScript, for Android and iOS.

> **Status:** early development. The chat, conversations and settings screens are built as UI only: they use mock data and local state, with no navigation, AI server connection or saved data yet.

## Screens

The interface text is in Spanish.

| Screen | What it shows | Not working yet |
| --- | --- | --- |
| **Chat** (`screens/Chats`) | Mock messages with user bubbles, assistant text and code blocks, plus a message input | Sending only logs the text and clears the input. The header buttons only log. **Copiar** in code blocks changes its label but does not copy. |
| **Conversations** (`screens/Conversations`) | A list of mock conversations with a search bar that filters by title and preview | Opening a conversation, the selection button and **Nueva conversación** |
| **Settings** (`screens/Settings`) | Server URL and connection status, model selection (`llama3.2`, `qwen3`, `gemma3`) and instructions for the AI | **Probar conexión** always reports a connection, the back button does nothing, and changes are lost when the app restarts |

`components/WelcomeChat.tsx` is a welcome view with suggested prompts for new chats. No screen uses it yet.

### Switching screens

There is no navigation yet, so `App.tsx` renders one screen at a time, currently Settings. To see another one, change which screen is uncommented in `AppContent`:

```tsx
{/* <ChatScreen /> */}
{/* <ConversationsScreen /> */}
<SettingsScreen />
```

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
├── App.tsx                 # Root component (SafeAreaProvider, StatusBar, current screen)
├── index.js                # Entry point: registers the app with AppRegistry
├── app.json                # App name used for registration
│
├── assets/
│   └── icons/              # PNG icons used in headers, inputs and lists
├── components/             # Components not tied to one screen
│   ├── CodeBlock.tsx       # Code block with language label and copy button
│   └── WelcomeChat.tsx     # Welcome view with suggested prompts (not used yet)
├── data/
│   └── MockData.ts         # Mock messages and conversations
├── screens/                # One folder per screen, with its own components
│   ├── Chats/
│   │   ├── ChatScreen.tsx
│   │   ├── Header.tsx      # Current model, conversations and new chat buttons
│   │   ├── Content.tsx     # Message list
│   │   └── Footer.tsx      # Message input, or the new conversation button
│   ├── Conversations/
│   │   ├── ConversationScreen.tsx
│   │   ├── Header.tsx
│   │   └── SearchBar.tsx
│   └── Settings/
│       ├── SettingScreen.tsx   # Also contains the AI instructions field
│       ├── Header.tsx
│       ├── ServerTest.tsx      # Server URL and connection status
│       └── ModelSelection.tsx  # Model picker
├── types/
│   ├── conversations.ts    # Conversation type
│   └── messages.ts         # Message and MessagePart types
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

The Conversations screen reuses `screens/Chats/Footer.tsx` for its **Nueva conversación** button.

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
