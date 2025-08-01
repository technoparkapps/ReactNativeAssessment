import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Navbar is in Header via navigation */}
      <Text>This is a blank page</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', padding: 16, justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold' },
  right: { flexDirection: 'row', alignItems: 'center' },
  search: {
    backgroundColor: '#f1f1f1', width: 200, height: 36, borderRadius: 4, marginRight: 8, paddingHorizontal: 8
  },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' }
});

