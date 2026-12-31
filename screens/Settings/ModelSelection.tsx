import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

function ModelSelection({
  selectedModel,
  setSelectedModel,
}: {
  selectedModel: string;
  setSelectedModel: (model: string) => void;
}) {
  const MODELS = ['llama3.2', 'qwen3', 'gemma3'];
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Modelo</Text>
      <View style={styles.card}>
        {MODELS.map((model, index) => {
          const isSelected = selectedModel === model;
          const isLast = index === MODELS.length - 1;
          return (
            <TouchableOpacity
              key={model}
              style={[styles.radioRow, !isLast && styles.radioRowBorder]}
              onPress={() => setSelectedModel(model)}
              activeOpacity={0.7}
            >
              <Text style={styles.radioLabel}>{model}</Text>
              <View
                style={[
                  styles.radioOuter,
                  isSelected && styles.radioOuterSelected,
                ]}
              >
                {isSelected && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default ModelSelection;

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
});
