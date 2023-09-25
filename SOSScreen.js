import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import CallEmergency from 'react-native-call-emergency';
import { useNavigation } from "@react-navigation/native";
import TabBar from "./components/TabBar";


const SOSScreen = () => {
  const makeEmergencyCall = () => {
    CallEmergency.makeCall()
      .then(() => {
        console.log('Emergency call initiated.');
      })
      .catch((error) => {
        console.error('Error initiating emergency call:', error);
      });
  };

  return (
    <View style={styles.androidLarge1}>
    <View style={styles.container}>
      <Text style={styles.title}>Emergency SOS</Text>
      <TouchableOpacity onPress={makeEmergencyCall} style={styles.sosButton}>
        <Text style={styles.buttonText}>Call Emergency</Text>
      </TouchableOpacity>
    </View>
     <TabBar/>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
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
  
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  sosButton: {
    backgroundColor: 'red',
    padding: 16,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SOSScreen;
