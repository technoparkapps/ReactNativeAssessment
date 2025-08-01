import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableWithoutFeedback,
  Platform,
} from 'react-native';

const NAV_ITEMS = ['Home', 'Edit', 'Layout'];
const DROPDOWN_ITEMS = ['Option A', 'Option B', 'Option C', 'Another One', 'Sample Item'];

export default function NavbarWithDropdown() {
  const [openItem, setOpenItem] = useState(null);
  const [searchText, setSearchText] = useState('');

  const toggleDropdown = (item) => {
    if (openItem === item) {
      setOpenItem(null);
    } else {
      setSearchText('');
      setOpenItem(item);
    }
  };

  const closeDropdown = () => {
    setOpenItem(null);
    setSearchText('');
  };

  const filteredItems = DROPDOWN_ITEMS.filter((item) =>
    item.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <TouchableWithoutFeedback onPress={closeDropdown}>
      <View style={styles.container}>
        <View style={styles.navbar}>
          {NAV_ITEMS.map((item) => (
            <View key={item} style={styles.navItem}>
              <TouchableOpacity onPress={() => toggleDropdown(item)} style={styles.navButton}>
                <Text style={styles.navText}>{item}</Text>
              </TouchableOpacity>

              {openItem === item && (
                <View style={styles.dropdown}>
                  <View style={styles.dropdownHeader}>
                    <TextInput
                      style={styles.searchInput}
                      placeholder="Search..."
                      value={searchText}
                      onChangeText={setSearchText}
                    />
                    <TouchableOpacity onPress={closeDropdown}>
                      <Text style={styles.closeText}>X</Text>
                    </TouchableOpacity>
                  </View>

                  <FlatList
                    data={filteredItems}
                    keyExtractor={(item, index) => item + index}
                    renderItem={({ item }) => (
                      <TouchableOpacity style={styles.option} onPress={() => {
                        console.log('Selected:', item);
                        closeDropdown();
                      }}>
                        <Text>{item}</Text>
                      </TouchableOpacity>
                    )}
                    ListEmptyComponent={
                      <Text style={styles.noResults}>No results found</Text>
                    }
                  />
                </View>
              )}
            </View>
          ))}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 20,
  },
  navItem: {
    position: 'relative',
  },
  navButton: {
    padding: 10,
    backgroundColor: '#ddd',
    borderRadius: 5,
  },
  navText: {
    fontWeight: 'bold',
  },
  dropdown: {
    position: 'absolute',
    top: 45,
    width: 200,
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    zIndex: 10,
    ...Platform.select({
      web: { shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
      android: { elevation: 5 },
    }),
  },
  dropdownHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    borderColor: '#ccc',
    borderBottomWidth: 1,
    marginRight: 8,
    paddingHorizontal: 8,
  },
  closeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  option: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  noResults: {
    padding: 12,
    color: '#888',
    fontStyle: 'italic',
  },
});
