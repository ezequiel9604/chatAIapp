import React from 'react';
import { View, TextInput, Image, StyleSheet } from 'react-native';

function SearchBarConversation({
  searchQuery,
  setSearchQuery,
}: {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}) {
  return (
    <View style={styles.searchContainer}>
      <Image
        source={require('../assets/icons/search_black.png')}
        style={{ width: 20, height: 20 }}
      />
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar"
        placeholderTextColor="#7A857E"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
    </View>
  );
}

export default SearchBarConversation;

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8ECE8',
    borderRadius: 14,
    marginHorizontal: 20,
    marginBottom: 16,
    paddingHorizontal: 14,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A1A',
    paddingVertical: 0,
  },
});
