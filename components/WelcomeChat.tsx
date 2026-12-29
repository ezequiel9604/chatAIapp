import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

const SUGGESTIONS = [
  'Explícame un error de código',
  'Resume un texto largo',
  'Ayúdame a redactar un correo',
];

function WelcomeChat() {
  const handleSuggestionPress = (suggestion: string) => () => {
    console.log(`Suggestion pressed: ${suggestion}`);
  };

  return (
    <View style={styles.mainContent}>
      <View style={styles.heroSection}>
        <Text style={styles.heroTitle}>¿En qué{'\n'}trabajamos hoy?</Text>
      </View>

      {/* Suggestions List */}
      <View style={styles.suggestionsContainer}>
        {SUGGESTIONS.map((suggestion, index) => (
          <TouchableOpacity
            key={index}
            style={styles.suggestionRow}
            onPress={handleSuggestionPress(suggestion)}
            activeOpacity={0.6}
          >
            <Text style={styles.suggestionText}>{suggestion}</Text>
            <Image
              source={require('../assets/icons/pointing_arrow_black.png')}
              style={{ width: 18, height: 18 }}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

export default WelcomeChat;

const styles = StyleSheet.create({
  mainContent: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 12,
  },
  heroSection: {
    marginBottom: 28,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#141A16',
    lineHeight: 38,
    letterSpacing: -0.8,
  },
  suggestionsContainer: {
    borderTopWidth: 1,
    borderTopColor: '#eef2ee',
  },
  suggestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#eef2ee',
  },
  suggestionText: {
    fontSize: 16,
    color: '#2C352F',
    fontWeight: '400',
  },
});
