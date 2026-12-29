import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

interface HeaderChatProps {
  modelName?: string;
}

function HeaderChat({ modelName = 'llama3.2' }: HeaderChatProps) {
  function handlePlusPress() {
    // Handle the plus button press here
    console.log('Plus button pressed');
  }

  function handleConversationsPress() {
    // Handle the conversations button press here
    console.log('Conversations button pressed');
  }

  return (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={handleConversationsPress}
        style={styles.iconButton}
      >
        <Image
          source={require('../assets/icons/section_black.png')}
          style={styles.iconButton}
        />
      </TouchableOpacity>

      <View style={styles.headerTitleContainer}>
        <View style={styles.modelBadge}>
          <View style={styles.statusDot} />
          <Text style={styles.modelText}>{modelName}</Text>
        </View>
      </View>

      <TouchableOpacity onPress={handlePlusPress} style={styles.iconButton}>
        <Image
          source={require('../assets/icons/plus_black.png')}
          style={styles.iconButton}
        />
      </TouchableOpacity>
    </View>
  );
}

export default HeaderChat;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F8F7',
  },
  container: {
    flex: 1,
  },
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBEA',
    backgroundColor: '#F8F8F7',
  },
  iconButton: {
    padding: 4,
    width: 24,
    height: 24,
    alignItems: 'center',
  },
  menuIconLineLong: {
    width: 18,
    height: 2,
    backgroundColor: '#1C2B22',
    marginBottom: 4,
    borderRadius: 1,
  },
  menuIconLineShort: {
    width: 12,
    height: 2,
    backgroundColor: '#1C2B22',
    alignSelf: 'flex-start',
    marginLeft: 3,
    borderRadius: 1,
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    letterSpacing: -0.2,
  },
  modelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 3,
    backgroundColor: '#1E6B4E',
    marginRight: 5,
  },
  modelText: {
    fontSize: 16,
    color: '#7A7A7A',
    fontWeight: '400',
  },
});
