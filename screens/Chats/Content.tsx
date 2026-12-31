import React, { useEffect, useRef } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import CodeBlock from '../../components/CodeBlock';
import { Message } from '../../types/messages';

function Content({ messages }: { messages: Message[] }) {
  const scrollViewRef = useRef<any>(null);

  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  return (
    <ScrollView
      ref={scrollViewRef}
      style={styles.chatArea}
      contentContainerStyle={styles.chatContent}
      showsVerticalScrollIndicator={false}
    >
      {messages.length > 0 &&
        messages.map(message => (
          <View key={message.id} style={styles.messageGroup}>
            {message.role === 'user' ? (
              <View style={styles.userBubbleWrapper}>
                <View style={styles.userBubble}>
                  {message.parts.map((part, idx) => (
                    <Text key={idx} style={styles.userText}>
                      {part.type === 'text' ? part.content : ''}
                    </Text>
                  ))}
                </View>
              </View>
            ) : (
              <View style={styles.assistantContainer}>
                {message.parts.map((part, idx) => {
                  if (part.type === 'text') {
                    return (
                      <Text key={idx} style={styles.assistantText}>
                        {part.content}
                      </Text>
                    );
                  }
                  if (part.type === 'code') {
                    return (
                      <CodeBlock
                        key={idx}
                        language={part.language}
                        code={part.content}
                      />
                    );
                  }
                  return null;
                })}
              </View>
            )}
          </View>
        ))}
    </ScrollView>
  );
}

export default Content;

const styles = StyleSheet.create({
  chatArea: {
    flex: 1,
  },
  chatContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    backgroundColor: '#F8F8F7',
  },
  messageGroup: {
    marginBottom: 20,
  },

  // User Message
  userBubbleWrapper: {
    alignItems: 'flex-end',
    marginBottom: 4,
  },
  userBubble: {
    backgroundColor: '#236B48',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 18,
    borderBottomRightRadius: 4, // Subtle asymmetric corner as in design
    maxWidth: '85%',
  },
  userText: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
  },

  // Assistant Message
  assistantContainer: {
    alignSelf: 'stretch',
    paddingRight: 8,
  },
  assistantText: {
    color: '#2C352F',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
    marginBottom: 12,
  },
});
