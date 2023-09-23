import * as React from "react";
import { Text, StyleSheet, View, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Color, FontFamily, FontSize, Border } from "./GlobalStyles";

const HomeScreen = () => {
  const navigation = useNavigation();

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
    <View style={styles.androidLarge1}>
      <View style={styles.welcomeParent}>
        <Text style={[styles.welcome, styles.searchTypo]}>Welcome ,</Text>
        <Text style={[styles.ishwaryaS, styles.searchTypo]}>ISHWARYA S</Text>
      </View>
      <LinearGradient
        style={styles.androidLarge1Child}
        locations={[0, 1]}
        colors={["#0085ff", "#00b2ff"]}
      />
      <Text style={[styles.accessimate, styles.sosTypo]}>AccessiMate</Text>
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
      <View style={[styles.cards, styles.cardsShadowBox]}>
        <View style={[styles.cardsChild, styles.cardsLayout]} />
        <View style={[styles.cardsItem, styles.cardsLayout]} />
        <View style={[styles.cardsInner, styles.cardsInnerLayout]} />
        <View style={[styles.rectangleView, styles.cardsInnerLayout]} />
      </View>
      <Pressable
        style={[styles.emergencyButton, styles.cardsShadowBox]}
        onPress={() => navigation.navigate("AndroidLarge2")}
      >
        <Image
          style={styles.emergencyButtonChild}
          contentFit="cover"
          source={require("./assets/favicon.png")}
        />
        <Image
          style={styles.emergencyButtonItem}
          contentFit="cover"
          source={require("./assets/favicon.png")}
        />
        <Text style={[styles.sos, styles.sosTypo]}>SOS</Text>
      </Pressable>
      <Image
        style={styles.icons}
        contentFit="cover"
        source={require("./assets/favicon.png")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  searchTypo: {
    textAlign: "left",
    color: Color.colorBlack,
    fontFamily: FontFamily.interBold,
    fontWeight: "700",
    position: "absolute",
  },
  sosTypo: {
    fontSize: FontSize.size_lg,
    textAlign: "left",
    position: "absolute",
  },
  searchLayout: {
    height: 43,
    width: 326,
    position: "absolute",
  },
  cardsShadowBox: {
    shadowOpacity: 1,
    elevation: 24,
    shadowRadius: 24,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowColor: "rgba(0, 0, 0, 0.15)",
    position: "absolute",
  },
  cardsLayout: {
    height: 148,
    width: 140,
    borderRadius: Border.br_5xl,
    backgroundColor: Color.colorGainsboro,
    left: 0,
    position: "absolute",
  },
  cardsInnerLayout: {
    left: 169,
    height: 148,
    width: 140,
    borderRadius: Border.br_5xl,
    backgroundColor: Color.colorGainsboro,
    position: "absolute",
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
  welcomeParent: {
    top: 125,
    height: 51,
    width: 145,
    left: 27,
    position: "absolute",
  },
  androidLarge1Child: {
    top: 741,
    left: 6,
    borderRadius: 32,
    width: 350,
    height: 49,
    backgroundColor: "transparent",
    position: "absolute",
  },
  accessimate: {
    top: 35,
    left: 22,
    fontStyle: "italic",
    fontWeight: "900",
    fontFamily: FontFamily.interBlack,
    width: 125,
    height: 21,
    color: Color.colorBlack,
    fontSize: FontSize.size_lg,
  },
  groupChild: {
    borderRadius: 103,
    backgroundColor: Color.colorGainsboro,
    height: 43,
    width: 326,
    left: 0,
    top: 0,
    position: "absolute",
  },
  searchTabInner: {
    left: 0,
    top: 0,
  },
  search: {
    top: 13,
    left: 39,
    fontSize: 15,
    width: 74,
    height: 16,
    opacity: 0.75,
  },
  frameIcon: {
    top: 10,
    left: 10,
    width: 24,
    height: 24,
    position: "absolute",
    overflow: "hidden",
  },
  searchTab: {
    top: 63,
    left: 18,
  },
  cardsChild: {
    top: 0,
  },
  cardsItem: {
    top: 177,
  },
  cardsInner: {
    top: 0,
  },
  rectangleView: {
    top: 177,
  },
  cards: {
    top: 208,
    width: 309,
    height: 325,
    left: 27,
  },
  emergencyButtonChild: {
    top: -6,
    left: -10,
    width: 123,
    height: 119,
    position: "absolute",
  },
  emergencyButtonItem: {
    top: 3,
    left: -1,
    width: 105,
    height: 102,
    position: "absolute",
  },
  sos: {
    top: 39,
    left: 32,
    color: Color.colorWhite,
    width: 40,
    height: 38,
    fontSize: FontSize.size_lg,
    fontFamily: FontFamily.interBold,
    fontWeight: "700",
  },
  emergencyButton: {
    top: 584,
    left: 126,
    width: 103,
    height: 99,
  },
  icons: {
    height: "3.76%",
    width: "81.18%",
    top: "94%",
    right: "8.26%",
    bottom: "2.24%",
    left: "10.56%",
    maxWidth: "100%",
    maxHeight: "100%",
    position: "absolute",
    overflow: "hidden",
  },
  androidLarge1: {
    backgroundColor: Color.colorWhite,
    flex: 1,
    width: "100%",
    height: 800,
    overflow: "hidden",
  },
});

export default HomeScreen;
