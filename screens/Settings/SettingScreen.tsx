import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Header from './Header';
import ServerTest from './ServerTest';
import ModelSelection from './ModelSelection';

export default function SettingsScreen() {
  const [serverUrl, setServerUrl] = useState('http://192.168.1.50:3000');
  const [selectedModel, setSelectedModel] = useState('llama3.2');
  const [instructions, setInstructions] = useState(
    'Responde en español, de forma clara y breve. Si algo no lo sabes, dilo.',
  );
  const [isConnected, setIsConnected] = useState(true);

  const handleTestConnection = () => {
    // Add your actual connection test logic here
    setIsConnected(true);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Header />

        {/* Servidor Section */}
        <ServerTest
          serverUrl={serverUrl}
          isConnected={isConnected}
          setServerUrl={setServerUrl}
          handleTestConnection={handleTestConnection}
        />

        {/* Modelo Section */}
        <ModelSelection
          selectedModel={selectedModel}
          setSelectedModel={setSelectedModel}
        />

        {/* Instrucciones para la IA Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instrucciones para la IA</Text>
          <TextInput
            style={styles.textArea}
            value={instructions}
            onChangeText={setInstructions}
            multiline
            textAlignVertical="top"
          />
          <Text style={styles.helperText}>
            Se envían al inicio de cada conversación.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6F4', // Soft off-white/greenish background
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 26,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE0DC',
    borderRadius: 12,
    overflow: 'hidden',
  },
  radioRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  radioRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEF0EE',
  },
  radioLabel: {
    fontSize: 15,
    color: '#1A1A1A',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace', // Monospace for model names
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#9EA69E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: '#1B6B3A',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#1B6B3A',
  },
  textArea: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE0DC',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1A1A1A',
    height: 110,
    lineHeight: 22,
  },
  helperText: {
    fontSize: 13,
    color: '#6C756C',
    marginTop: 8,
    paddingHorizontal: 2,
  },
});
