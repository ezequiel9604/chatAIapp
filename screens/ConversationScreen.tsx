import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
} from 'react-native';
import FooterChat from '../components/FooterChat';
import HeaderConversation from '../components/HeaderConversation';
import SearchBarConversation from '../components/SearchBarConversation';
import { mockConversations } from '../data/MockData';

interface ConversationsScreenProps {
  onSelectConversation?: (id: string) => void;
  onNewConversation?: () => void;
}

export default function ConversationsScreen({
  onSelectConversation,
  onNewConversation,
}: ConversationsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = mockConversations.filter(
    c =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.preview.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        {/* Header */}
        <HeaderConversation />

        {/* Search Bar */}
        <SearchBarConversation
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Conversation List */}
        <ScrollView
          style={styles.listArea}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {filteredConversations.map((item, index) => (
            <View key={item.id}>
              <TouchableOpacity
                style={styles.conversationRow}
                onPress={() => onSelectConversation?.(item.id)}
                activeOpacity={0.6}
              >
                <View style={styles.conversationTextContainer}>
                  <Text style={styles.conversationTitle}>{item.title}</Text>
                  <Text style={styles.conversationPreview} numberOfLines={1}>
                    {item.preview}
                  </Text>
                </View>
                <Text style={styles.conversationTime}>{item.time}</Text>
              </TouchableOpacity>
              {index < filteredConversations.length - 1 && (
                <View style={styles.separator} />
              )}
            </View>
          ))}
        </ScrollView>

        {/* Bottom Button */}
        <FooterChat isNewConversationVisible={true} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F8F7',
  },
  container: {
    flex: 1,
  },

  // List
  listArea: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  conversationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  conversationTextContainer: {
    flex: 1,
    paddingRight: 12,
  },
  conversationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#141A16',
    marginBottom: 4,
  },
  conversationPreview: {
    fontSize: 14,
    color: '#5A655E',
    lineHeight: 20,
  },
  conversationTime: {
    fontSize: 13,
    color: '#7A857E',
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E8E5',
  },

  // Footer
  footer: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#F8F8F7',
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
