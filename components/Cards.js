import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Button, Image } from '@rneui/themed';

const data = [
  {
    id: '1',
    title: 'Card 1',
    image: require('../assets/Volunteer.png'), // Replace with your image source
  },
  {
    id: '2',
    title: 'Card 2',
    image: require('../assets/Location.png'), // Replace with your image source
  },
  {
    id: '3',
    title: 'Card 3',
    image: require('../assets/Community.jpeg'), // Replace with your image source
  },
  {
    id: '4',
    title: 'Card 4',
    image: require('../assets/Volunteer.png'), // Replace with your image source
  },
];

const Cards = () => {
  const renderCard = (item) => (
    <TouchableOpacity
      key={item.id}
      style={styles.cardContainer}
      onPress={() => {
        // Handle card press here
        console.log(`Pressed on ${item.title}`);
      }}
    >
      <Card>
        <Image source={item.image} style={styles.cardImage} resizeMode="contain" />
      </Card>
    </TouchableOpacity>
  );

  // Create two rows of cards
  const firstRow = data.slice(0, 2).map((item) => renderCard(item));
  const secondRow = data.slice(2, 4).map((item) => renderCard(item));

  return (
    <View style={styles.container}>
      <View style={styles.cardsRow}>
        {firstRow}
      </View>
      <View style={styles.cardsRow}>
        {secondRow}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  cardContainer: {
    flex: 1,
    paddingHorizontal: 5,
  },
  cardImage: {
    width: 100,
    aspectRatio: 1, // Adjust the width to create square cards // Maintain the aspect ratio of the image
  },
});

export default Cards;
