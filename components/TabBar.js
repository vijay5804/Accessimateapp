import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const TabBar = ({ activeTab, setActiveTab }) => {
  const navigation = useNavigation();

  const tabs = [
    { name: 'Home', icon: require('../assets/HomeIcon.png'), screen: 'Home' },
    { name: 'Maps', icon: require('../assets/Maps.png'), screen: 'Location' },
    { name: 'Notification', icon: require('../assets/BellIcon.png'), screen: 'Notification' },
    { name: 'Profile', icon: require('../assets/ProfileIcon.png'), screen: 'Profile' },
  ];

  const handleTabPress = (screenName) => {
    navigation.navigate(screenName);
  };

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.tab,
            activeTab === index ? styles.activeTab : null,
          ]}
          onPress={() => handleTabPress(tab.screen)}
        >
          <Image
            source={tab.icon}
            style={styles.tabIcon}
          />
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
    backgroundColor: '#007BFF',
    height: 60, // Increased the height for a sleeker appearance
    borderTopLeftRadius: 20, // Added curved edges
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20, // Added curved edges
    overflow: 'hidden', // Hide overflowing content
    elevation: 4, // Add shadow for a sleek look
    position: 'absolute', // Position at the bottom
    bottom: 5, // Place it at the bottom of the screen
    left: 0,
    right: 0,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  tabIcon: {
    width: 24, // Increased icon size for better visibility
    height: 24, // Increased icon size for better visibility
  },
  tabText: {
    fontSize: 16,
    color: '#666',
  },
  activeTab: {
    backgroundColor: '#0056b3',
  },
  activeTabText: {
    color: '#FFF',
  },
});

export default TabBar;