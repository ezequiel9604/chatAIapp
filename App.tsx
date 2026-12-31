import {
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import HeaderChat from './screens/Chats/Header';
import ChatScreen from './screens/Chats/ChatScreen';
import SettingsScreen from './screens/Settings/SettingScreen';
import ConversationsScreen from './screens/Conversations/ConversationScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View
      style={{
        ...styles.container,
        marginTop: safeAreaInsets.top,
        marginBottom: safeAreaInsets.bottom,
      }}
    >
      {/* <ChatScreen /> */}
      {/* <ConversationsScreen /> */}
      <SettingsScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
