import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

function HeaderConversation() {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Conversaciones</Text>
      <TouchableOpacity style={styles.filterButton} activeOpacity={0.6}>
        <Image
          source={require('../assets/icons/selection_black.png')}
          style={{ width: 20, height: 20 }}
        />
      </TouchableOpacity>
    </View>
  );
}

export default HeaderConversation;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#141A16',
    letterSpacing: -0.5,
  },
  filterButton: {
    padding: 6,
  },
});
