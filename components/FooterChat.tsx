import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Text,
} from 'react-native';

function FooterChat({
  isNewConversationVisible,
}: {
  isNewConversationVisible: boolean;
}) {
  const [inputText, setInputText] = useState('');

  function sendMessage() {
    // Handle sending the message here
    console.log('Message sent:', inputText);
    setInputText(''); // Clear the input after sending
  }

  return (
    <View style={styles.footer}>
      {!isNewConversationVisible ? (
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Escribe un mensaje"
            placeholderTextColor="#8E9891"
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Image
              source={require('../assets/icons/up_arrow_white.png')}
              style={styles.sendIcon}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          style={styles.newConversationButton}
          activeOpacity={0.8}
        >
          <Image
            source={require('../assets/icons/plus_black.png')}
            style={styles.sendIcon}
          />
          <Text style={styles.newConversationText}>Nueva conversación</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default FooterChat;

const styles = StyleSheet.create({
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F8F8F7',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#E4E6E4',
    paddingLeft: 18,
    paddingRight: 6,
    paddingVertical: 6,
    minHeight: 52,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A1A',
    maxHeight: 100,
    paddingTop: 8,
    paddingBottom: 8,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#236B48',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  sendIcon: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
  },
  newConversationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1F6846',
    borderRadius: 26,
    height: 52,
    gap: 8,
  },
  newConversationText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
