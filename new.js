import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

const AndroidLarge1 = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Dummy list of destinations for demonstration
  const destinations = [
    'Destination 1',
    'Destination 2',
    'Destination 3',
    // Add more destinations here
  ];

  const performSearch = () => {
    // Implement your search logic here
    // For demonstration, we filter the destinations based on the search query
    const filteredDestinations = destinations.filter((destination) =>
      destination.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // You can use 'filteredDestinations' to display search results or take further actions.
    console.log('Search results:', filteredDestinations);
  };

  return (
    <View style={styles.container}>
      <View style={styles.welcomeParent}>
        <Text style={[styles.welcome, styles.searchTypo]}>Welcome ,</Text>
        <Text style={[styles.ishwaryaS, styles.searchTypo]}>ISHWARYA S</Text>
      </View>
      {/* Other components */}
      <TextInput
        style={styles.searchInput}
        onChangeText={(text) => setSearchQuery(text)}
        value={searchQuery}
        placeholder="Search..."
      />
      <TouchableOpacity onPress={performSearch} style={styles.searchButton}>
        <Text>Search</Text>
      </TouchableOpacity>
      {/* Other components */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // Add your other styles here
  },
  searchTypo: {
    textAlign: 'left',
    color: Color.colorBlack,
    fontFamily: FontFamily.interBold,
    fontWeight: '700',
    position: 'absolute',
  },
  // Add your other styles here
  welcomeParent: {
    top: 125,
    height: 51,
    width: 145,
    left: 27,
    position: 'absolute',
  },
  welcome: {
    fontSize: 20,
    width: 97,
    height: 23,
    left: 0,
    top: 0,
  },
  ishwaryaS: {
    top: 23,
    fontSize: 22,
    height: 28,
    left: 0,
    width: 145,
  },
  searchInput: {
    width: 200,
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
    marginRight: 10,
  },
  searchButton: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
  },
});

export default AndroidLarge1;
