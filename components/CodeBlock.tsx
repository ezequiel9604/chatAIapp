import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native';

type CodeBlockProps = {
  language: string;
  code: string;
};

function CodeBlock({ language, code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <View style={styles.codeContainer}>
      <View style={styles.codeHeader}>
        <Text style={styles.codeLanguage}>{language}</Text>
        <TouchableOpacity onPress={handleCopy}>
          <Text style={styles.copyButton}>{copied ? 'Copiado' : 'Copiar'}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.codeContent}>{code}</Text>
    </View>
  );
}

export default CodeBlock;

const styles = StyleSheet.create({
  codeContainer: {
    backgroundColor: '#161E19',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 14,
    marginTop: 2,
  },
  codeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#243029',
  },
  codeLanguage: {
    color: '#95A59B',
    fontSize: 13,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  copyButton: {
    color: '#E1EAE4',
    fontSize: 13,
    fontWeight: '600',
  },
  codeContent: {
    color: '#F0F4F1',
    fontSize: 14,
    lineHeight: 22,
    paddingHorizontal: 14,
    paddingVertical: 16,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
});
