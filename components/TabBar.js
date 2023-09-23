import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome'; // Import icons from the library

const TabBar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { name: 'Home', icon: 'home' }, // Add your tab names and corresponding icons here
    { name: 'Profile', icon: 'user' },
  ];

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.tab,
            activeTab === index ? styles.activeTab : null,
          ]}
          onPress={() => setActiveTab(index)}
        >
          <Icon
            name={tab.icon}
            size={20} // Adjust the icon size as needed
            color={activeTab === index ? '#FFF' : '#666'} // Icon color
          />
          <Text
            style={[
              styles.tabText,
              activeTab === index ? styles.activeTabText : null,
            ]}
          >
            {tab.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#007BFF', // Background color of the tab bar
    height: 50, // Adjust the height as needed
    borderTopWidth: 1,
    borderTopColor: '#DDD',
    position: 'absolute', // Position the tab bar at the bottom
    bottom: 0, // Place it at the bottom of the screen
    left: 0, // Stretch it horizontally
    right: 0,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  tabText: {
    fontSize: 16,
    color: '#666', // Default text color
  },
  activeTab: {
    backgroundColor: '#0056b3', // Background color of the active tab
  },
  activeTabText: {
    color: '#FFF', // Text color of the active tab
  },
});

export default TabBar;
