import React, { useState } from 'react';
import {
  Platform,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';

const NAV_ITEMS = ['Home', 'Edit', 'Layout'];

export default function AdaptiveNavbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen(prev => !prev);
  const closeDropdown = () => setIsDropdownOpen(false);

  const handleSelect = (item) => {
    console.log(`Selected: ${item}`);
    closeDropdown();
  };

  const renderNavItem = (item) => (
    <TouchableOpacity key={item} style={styles.navButton} onPress={() => handleSelect(item)}>
      <Text style={styles.navText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <TouchableWithoutFeedback onPress={closeDropdown}>
      <View style={styles.container}>
        {Platform.OS === 'web' ? (
          // WEB: Inline nav
          <View style={styles.navbar}>
            {NAV_ITEMS.map(renderNavItem)}
          </View>
        ) : (
          // MOBILE: Toggleable dropdown
          <View style={styles.dropdownWrapper}>
            <TouchableOpacity style={styles.navButton} onPress={toggleDropdown}>
              <Text style={styles.navText}>Menu ▾</Text>
            </TouchableOpacity>
            {isDropdownOpen && (
              <View style={styles.dropdown}>
                <FlatList
                  data={NAV_ITEMS}
                  keyExtractor={(item) => item}
                  renderItem={({ item }) => (
                    <TouchableOpacity style={styles.dropdownItem} onPress={() => handleSelect(item)}>
                      <Text>{item}</Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
            )}
          </View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 20,
  },
  navButton: {
    padding: 10,
    backgroundColor: '#ddd',
    borderRadius: 5,
    marginRight: 10,
  },
  navText: {
    fontWeight: 'bold',
  },
  dropdownWrapper: {
    position: 'relative',
  },
  dropdown: {
    position: 'absolute',
    top: 45,
    width: 150,
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    zIndex: 10,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});
