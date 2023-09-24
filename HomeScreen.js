import * as React from "react";
import { Text, StyleSheet, View, Pressable, Image, TextInput } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { Color, FontFamily, FontSize, Border } from "./GlobalStyles";
import TabBar from "./components/TabBar";
import Cards from './components/Cards';
import Sos from './components/Sos';

const HomeScreen = () => {
  const navigation = useNavigation();
  
  return (
    <View style={styles.androidLarge1}>

      <View style={styles.welcomeParent}>
        <Text style={[styles.welcome, styles.searchTypo]}>Welcome,</Text>
        <Text style={[styles.ishwaryaS, styles.searchTypo]}>ISHWARYA S</Text>
      </View>
      <LinearGradient
        style={styles.androidLarge1Child}
        locations={[0, 1]}
        colors={["#0085ff", "#00b2ff"]}
      />
      <Image style={[styles.accessimate, styles.sosTypo]} source={require("./assets/AccessiMate.png")}></Image>
      <View style={styles.searchBar}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search"
        placeholderTextColor="#888"
      />
      <Image
        style={styles.searchIcon}
        source={require('./assets/frame.png')}
      />
    </View>
      <Cards/>
      <Sos/>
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
    left: 20,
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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    top:40,
    color: "Black",
    borderTopLeftRadius: 30, // Added curved edges
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
    borderBottomLeftRadius: 30,
    opacity: 0.75,
    backgroundColor: "#D9D9D9",
    margin: 16,
    elevation: 2,
    color: Color.colorBlack, // Add elevation for shadow on Android
  },
  searchInput: {
    flex: 1,
    paddingLeft: 8,
    fontSize: 16,
    color: 'black',
  },
  searchIcon: {
    width: 24,
    height: 24,
    tintColor: 'black',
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
    overflow: "visible",
  },
});

export default HomeScreen;