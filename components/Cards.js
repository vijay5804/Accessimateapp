import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Pressable, Image } from 'react-native';
import { Color, FontFamily, FontSize, Border } from "../GlobalStyles";
import { useNavigation } from '@react-navigation/native';

const Cards = () => {

  const navigation = useNavigation();

  const handleVolunteerCardPress = () => {
    console.log("Pressed on Volunteer Card");
    navigation.navigate("Volunteer");
    // Add your custom logic here
  };
  const handleLocationCardPress = () => {
    console.log("Pressed on Location Card");
    navigation.navigate("Location");
    // Add your custom logic here
  };

  // Handle the press for Community image
  const handleCommunityPress = () => {
    console.log("Pressed on Community");
    navigation.navigate("Community");
    // Add your custom logic here
  };

  // Handle the press for Travel Icon image
  const handleTravelIconPress = () => {
    console.log("Pressed on Travel Icon");
    navigation.navigate("Travel");
    // Add your custom logic here
  };

  return (
    <View style={[styles.cards, styles.cardsShadowBox]}>
        <Pressable onPress={handleVolunteerCardPress} style={[styles.PressableImage]}>
        <Image
          style={[styles.cardsChild, styles.cardsLayout]}
          contentFit="cover"
          source={require("../assets/VolunteerCard.png")}
        /><Text style={[styles.CardText1]}>Volunteer</Text>
        </Pressable>
        <Pressable onPress={handleLocationCardPress} style={[styles.PressableImage]}>
        <Image
          style={[styles.cardsInner, styles.cardsInnerLayout]}
          contentFit="cover"
          source={require("../assets/LocationCard.png")}
        /><Text style={[styles.CardText2]}>Location</Text>
        </Pressable>
        <Pressable onPress={handleCommunityPress} style={[styles.PressableImage]}>
        <Image
          style={[styles.cardsItem, styles.cardsLayout]}
          contentFit="cover"
          source={require("../assets/Community.png")}
        /><Text style={[styles.CardText3]}>Community</Text>
        </Pressable>
        <Pressable onPress={handleTravelIconPress} style={[styles.PressableImage]}>
        <Image
          style={[styles.cardschildren, styles.cardsInnerLayout]}
          contentFit="cover"
          source={require("../assets/TravelIcon.png")}
          onError={(error) => console.error("Image loading error:", error)}
        /><Text style={[styles.CardText4]}>Travel</Text>
        </Pressable>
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
    left: 5,
    top: 0,
  },
  ishwaryaS: {
    top: 23,
    fontSize: 22,
    height: 28,
    left: 5,
    width: 145,
  },
  welcomeParent: {
    top: 125,
    height: 51,
    width: 145,
    left: 132,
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
  CardText1: {
    left:37,
    top: 28,
  },
  CardText2: {
    left:207,
    top: 3,
  },
  CardText3: {
    left:30,
    top: 187,
  },
  CardText4: {
    left:217,
    top: 170,
  },
  cardschildren: {
    left:37,
    top: 160,
  },
  accessimate: {
    top: 15,
    left: 130,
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
    left: 5,
    top: 0,
  },
  search: {
    top: 13,
    left: 44,
    fontSize: 15,
    width: 74,
    height: 16,
    opacity: 0.75,
  },
  frameIcon: {
    top: 10,
    left: 15,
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
    top: 20,
    
  },
  cardsItem: {
    top: 177,
  },
  cardsInner: {
    top: -1,
  },
  rectangleView: {
    top: 177,
  },
  volunteer: {
    top: 7,
    left: 43,
    fontSize: FontSize.captionSubdue_size,
    color: "#4471a5",
  },
  sosTypo: {
    fontFamily: FontFamily.interBold,
    fontWeight: "700",
    position: "absolute",
    textAlign: "left",
  },
  cards: {
    top: 208,
    width: 309,
    height: 325,
    left: 50,
  },
  emergencyButtonChild: {
    top: -6,
    left: -10,
    width: 123,
    height: 119,
    position: "absolute",
  },
  emergencyButtonItem: {
    top: 2,
    left: 0,
    width: 105,
    height: 102,
    position: "absolute",
  },
  sos: {
    top: 39,
    left: 34,
    color: Color.colorWhite,
    width: 40,
    height: 38,
    fontSize: FontSize.size_lg,
    fontFamily: FontFamily.interBold,
    fontWeight: "700",
  },
  emergencyButton: {
    top: 540,
    left: 140,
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
export default Cards;