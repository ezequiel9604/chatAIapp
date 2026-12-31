import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

function ServerTest({
  serverUrl,
  isConnected,
  setServerUrl,
  handleTestConnection,
}: {
  serverUrl: string;
  isConnected: boolean;
  setServerUrl: (url: string) => void;
  handleTestConnection: () => void;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Servidor</Text>
      <TextInput
        style={styles.input}
        value={serverUrl}
        onChangeText={setServerUrl}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
      />
      <View style={styles.statusRow}>
        <View style={styles.statusLeft}>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: isConnected ? '#1B6B3A' : '#D9534F' },
            ]}
          />
          <Text style={styles.statusText}>
            {isConnected ? 'Conectado' : 'Desconectado'}
          </Text>
        </View>
        <TouchableOpacity onPress={handleTestConnection}>
          <Text style={styles.testConnectionText}>Probar conexión</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default ServerTest;

const styles = StyleSheet.create({
  section: {
    marginBottom: 26,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE0DC',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1A1A1A',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace', // Matches the monospace URL look
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingHorizontal: 2,
  },
  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    color: '#5C665C',
    fontWeight: '500',
  },
  testConnectionText: {
    fontSize: 14,
    color: '#1B6B3A',
    fontWeight: '600',
  },
});
