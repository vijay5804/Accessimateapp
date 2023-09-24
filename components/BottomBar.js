import * as React from "react";
import { Text, StyleSheet, View, Pressable } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { FontFamily, Border, Color, FontSize, Padding } from "../GlobalStyles";

const BottomBar = () => {
    const navigation = useNavigation();
    return (
        <View style={[styles.primaryNavigation, styles.cardsShadowBox]}>
        <Image
          style={styles.vectorIcon}
          contentFit="cover"
          source={require("../assets/Home.png")}
        />
        <Image
          style={styles.vectorIcon1}
          contentFit="cover"
          source={require("../assets/Location.png")}
        />
        <Pressable
          style={[styles.vector, styles.vectorLayout]}
          onPress={() => navigation.navigate("Notifications")}
        >
          <Image
            style={styles.icon}
            contentFit="cover"
            source={require("../assets/BellIcon.png")}
          />
        </Pressable>
        <Pressable
          style={[styles.vector1, styles.vectorLayout]}
          onPress={() => navigation.navigate("Profile")}
        >
          <Image
            style={styles.icon}
            contentFit="cover"
            source={require("../assets/Profile.png")}
          />
        </Pressable>
        <Image
          style={styles.vuesaxboldwallet2Icon}
          contentFit="cover"
          source={require("../assets/vuesaxboldwallet2.png")}
        />
        <Image
          style={styles.vuesaxboldwallet2Icon}
          contentFit="cover"
          source={require("../assets/vuesaxlinearchart2.png")}
        />
        <Image
          style={styles.vuesaxboldwallet2Icon}
          contentFit="cover"
          source={require("../assets/vuesaxlinearnotificationbing.png")}
        />
        <Image
          style={styles.vuesaxboldwallet2Icon}
          contentFit="cover"
          source={require("../assets/vuesaxlinearsetting1.png")}
        />
      </View>
    );
  };

  const styles = StyleSheet.create({
    searchLayout: {
      height: 43,
      width: 326,
    },
    sosTypo: {
      fontFamily: FontFamily.interBold,
      fontWeight: "700",
      position: "absolute",
      textAlign: "left",
    },
    cardsShadowBox: {
      shadowOpacity: 1,
      shadowOffset: {
        width: 0,
        height: 0,
      },
      marginTop: 24,
    },
    cardsLayout: {
      height: 148,
      width: 140,
      borderRadius: Border.br_5xl,
      left: 0,
      position: "absolute",
    },
    cardsInnerLayout: {
      left: 169,
      height: 148,
      width: 140,
      borderRadius: Border.br_5xl,
      backgroundColor: Color.colorGainsboro_100,
      position: "absolute",
    },
    vectorLayout: {
      height: 35,
      marginLeft: 45,
    },
    accessimate: {
      fontStyle: "italic",
      fontWeight: "900",
      fontFamily: FontFamily.interBlack,
      width: 125,
      height: 21,
      textAlign: "left",
      color: Color.colorBlack,
      fontSize: FontSize.size_lg,
    },
    groupChild: {
      borderRadius: 103,
      backgroundColor: Color.colorGainsboro_100,
      left: 0,
      top: 0,
      position: "absolute",
    },
    searchTabInner: {
      left: 0,
      top: 0,
      position: "absolute",
    },
    search: {
      top: 13,
      left: 39,
      fontSize: 15,
      width: 74,
      height: 16,
      opacity: 0.75,
      color: Color.colorBlack,
      fontWeight: "700",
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
      marginTop: 24,
    },
    welcome: {
      fontSize: FontSize.size_xl,
      width: 97,
      height: 23,
      left: 0,
      top: 0,
      color: Color.colorBlack,
      fontWeight: "700",
    },
    ishwaryaS: {
      top: 23,
      fontSize: 22,
      height: 28,
      width: 144,
      left: 0,
      color: Color.colorBlack,
      fontWeight: "700",
    },
    welcomeParent: {
      height: 51,
      width: 144,
      marginTop: 24,
    },
    cardsChild: {
      top: 0,
    },
    cardsItem: {
      top: 177,
      backgroundColor: Color.colorGainsboro_100,
    },
    cardsInner: {
      top: 0,
    },
    rectangleView: {
      top: 177,
    },
    cards: {
      width: 309,
      height: 325,
      elevation: 24,
      shadowRadius: 24,
      shadowColor: "rgba(0, 0, 0, 0.15)",
      shadowOpacity: 1,
      shadowOffset: {
        width: 0,
        height: 0,
      },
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
      fontWeight: "700",
      fontSize: FontSize.size_lg,
    },
    emergencyButton: {
      width: 103,
      height: 99,
      elevation: 24,
      shadowRadius: 24,
      shadowColor: "rgba(0, 0, 0, 0.15)",
      shadowOpacity: 1,
      shadowOffset: {
        width: 0,
        height: 0,
      },
    },
    vectorIcon: {
      width: 27,
      height: 27,
    },
    vectorIcon1: {
      width: 34,
      height: 34,
      marginLeft: 45,
    },
    icon: {
      height: "100%",
      width: "100%",
    },
    vector: {
      width: 32,
    },
    vector1: {
      width: 35,
    },
    vuesaxboldwallet2Icon: {
      width: 28,
      display: "none",
      marginLeft: 45,
      height: 28,
    },
    primaryNavigation: {
      borderRadius: Border.br_11xl,
      backgroundColor: Color.colorCornflowerblue_100,
      shadowColor: "rgba(39, 34, 70, 0.1)",
      shadowRadius: 12,
      elevation: 12,
      flexDirection: "row",
      justifyContent: "center",
      paddingHorizontal: Padding.p_21xl,
      shadowOpacity: 1,
      shadowOffset: {
        width: 0,
        height: 0,
      },
      paddingVertical: Padding.p_6xl,
      alignItems: "center",
    },
    home: {
      backgroundColor: Color.colorWhite,
      flex: 1,
      height: 800,
      paddingHorizontal: 7,
      paddingVertical: Padding.p_6xl,
      alignItems: "center",
      overflow: "hidden",
      width: "100%",
    },
  });
  
  export default BottomBar;
  