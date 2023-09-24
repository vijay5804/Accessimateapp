import * as React from "react";
import { Text, StyleSheet, View, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { Color, FontFamily, FontSize, Border } from "./GlobalStyles";
import TabBar from "./components/TabBar";

const HomeScreen = () => {
  const navigation = useNavigation();
  const handleVolunteerCardPress = () => {
    console.log("Pressed on Volunteer Card");
    // Add your custom logic here
  };
  const handleLocationCardPress = () => {
    console.log("Pressed on Location Card");
    // Add your custom logic here
  };

  // Handle the press for Community image
  const handleCommunityPress = () => {
    console.log("Pressed on Community");
    // Add your custom logic here
  };

  // Handle the press for Travel Icon image
  const handleTravelIconPress = () => {
    console.log("Pressed on Travel Icon");
    // Add your custom logic here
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
      <Image style={[styles.accessimate, styles.sosTypo]} source={require("./assets/AccessiMate.png")}></Image>
      <View style={[styles.searchTab, styles.searchLayout]}>
        <View style={[styles.searchTabInner, styles.searchLayout]}>
          <View style={[styles.searchTabInner, styles.searchLayout]}>
            <View style={styles.groupChild} />
          </View>
        </View>
        <Text style={[styles.search, styles.searchTypo]}>Search</Text>
        <Image
          style={styles.frameIcon}
          contentFit="cover"
          source={require("./assets/frame.png")}
        /> 
      </View>
      <View style={[styles.cards, styles.cardsShadowBox]}>
        <Pressable onPress={handleVolunteerCardPress}>
        <Image
          style={[styles.cardsChild, styles.cardsLayout]}
          contentFit="cover"
          source={require("./assets/VolunteerCard.png")}
        />
        </Pressable>
        <Pressable onPress={handleLocationCardPress}>
        <Image
          style={[styles.cardsInner, styles.cardsInnerLayout]}
          contentFit="cover"
          source={require("./assets/LocationCard.png")}
        />
        </Pressable>
        <Pressable onPress={handleCommunityPress}>
        <Image
          style={[styles.cardsItem, styles.cardsLayout]}
          contentFit="cover"
          source={require("./assets/Community.png")}
        />
        </Pressable>
        <Pressable onPress={handleTravelIconPress}>
        <Image
          style={[styles.cardsItem, styles.cardsInnerLayout]}
          contentFit="cover"
          source={require("./assets/TravelIcon.png")}
        />
        </Pressable>
      </View>
      <Pressable
        style={[styles.emergencyButton, styles.cardsShadowBox]}
        onPress={() => navigation.navigate("AndroidLarge2")}
      >
        <Image
          style={styles.emergencyButtonChild}
          contentFit="cover"
          source={require("./assets/ellipse-2.png")}
        />
        <Image
          style={styles.emergencyButtonItem}
          contentFit="cover"
          source={require("./assets/ellipse-3.png")}
        />
        <Text style={[styles.sos, styles.sosTypo]}>SOS</Text>
      </Pressable>
      <TabBar/>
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
  cardsItem: {
    top: 177,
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
    left: 40,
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
  cardsChild: {
    top: 0,
    elevation: 4, // Add elevation for shadow
    shadowColor: 'rgba(0, 0, 0, 0.5)', // Shadow color
    shadowOpacity: 0.5, // Shadow opacity
    shadowRadius: 4, // Shadow radius
    shadowOffset: {
      width: 0,
      height: 2, // Adjust the height for the desired shadow effect
    },
  },

  // Add shadow properties to the cardsInner
  cardsInner: {
    top: 0,
    elevation: 4, // Add elevation for shadow
    shadowColor: 'rgba(0, 0, 0, 0.5)', // Shadow color
    shadowOpacity: 0.5, // Shadow opacity
    shadowRadius: 4, // Shadow radius
    shadowOffset: {
      width: 0,
      height: 2, // Adjust the height for the desired shadow effect
    },
  },
});

export default HomeScreen;