import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import HeaderChat from '../components/HeaderChat';
import ContentChat from '../components/ContentChat';
import FooterChat from '../components/FooterChat';
import { mockMessages } from '../data/MockData';
import { Message } from '../types/messages';

export default function Chat() {
  const messages: Message[] = [];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <HeaderChat />
      <ContentChat messages={messages} />
      <FooterChat isNewConversationVisible={false} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
