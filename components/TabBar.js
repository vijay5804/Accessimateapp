import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'; // Import Image component

const TabBar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { name: 'Home', icon: require('../assets/Home.png') },
    { name: 'Maps', icon: require('../assets/Location.png') },
    { name: 'Notification', icon: require('../assets/Bell.png') }, // New tab
    { name: 'Profile', icon: require('../assets/Profile.png') }, // New tab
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
    height: 50,
    borderTopWidth: 1,
    borderTopColor: '#DDD',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  tabIcon: {
    width: 20,
    height: 20,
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
