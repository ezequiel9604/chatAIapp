import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import Header from './Header';
import Content from './Content';
import Footer from './Footer';
import { mockMessages } from '../../data/MockData';
import { Message } from '../../types/messages';

export default function Chat() {
  const messages: Message[] = [...mockMessages];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header />
      <Content messages={messages} />
      <Footer isNewConversationVisible={false} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
