import { Color, FontFamily, FontSize, Border } from "../GlobalStyles";
import { Text, StyleSheet, View, Pressable, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";0.
import Communications from 'react-native-communications';

const Sos = () =>
{
  const navigation = useNavigation();
  const handleEmergencyCall = () => {
    Communications.phonecall('8072395473', true);
  };
    return(
        <Pressable
        style={[styles.emergencyButton, styles.cardsShadowBox]}
        onPress={handleEmergencyCall}
      >
        <Image
          style={styles.emergencyButtonChild}
          contentFit="cover"
          source={require("../assets/ellipse-2.png")}
        />
        <Image
          style={styles.emergencyButtonItem}
          contentFit="cover"
          source={require("../assets/ellipse-3.png")}
        />
        <Text style={[styles.sos, styles.sosTypo]}>SOS</Text>
      </Pressable>
    )
}
export default Sos;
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
      backgroundColor: "white",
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
      width: 153,
      height: 149,
      position: "absolute",
    },
    emergencyButtonItem: {
      top: 2,
      left: 0,
      width: 135,
      height: 132,
      position: "absolute",
    },
    sos: {
      top: 49,
      left: 48,
      color: Color.colorWhite,
      width: 40,
      height: 38,
      fontSize: FontSize.size_lg,
      fontFamily: FontFamily.interBold,
      fontWeight: "700",
    },
    emergencyButton: {
      top: 585,
      left: 135,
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