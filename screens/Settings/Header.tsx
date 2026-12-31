import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

function Header() {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton}>
        <Image
          source={require('../../assets/icons/back_arrow_black.png')}
          style={{ width: 24, height: 24 }}
        />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Ajustes</Text>
    </View>
  );
}

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  backButton: {
    marginRight: 8,
    marginLeft: -8, // Offset for visual alignment
    padding: 4,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
  },
});
