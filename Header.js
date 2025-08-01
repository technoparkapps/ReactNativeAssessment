import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Entypo } from '@expo/vector-icons';

export default function Header() {
  const nav = useNavigation();
  const [open, setOpen] = useState(false);
  const toggle = () => { nav.toggleDrawer(); setOpen(prev => !prev); };

  return (
    <View style={styles.header}>
      <Text style={styles.title}>AEON</Text>
      <View style={styles.right}>
        <TextInput
          placeholder="Search documentation..."
          style={styles.search}
          editable={false}
        />
        <TouchableOpacity onPress={toggle}>
          <Entypo name={open ? 'cross' : 'menu'} size={24} />
        </TouchableOpacity>
      </View>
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
