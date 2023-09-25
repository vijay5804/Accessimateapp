import React from 'react';
<<<<<<< HEAD
import { View, Text, Button } from 'react-native';
import Communications from 'react-native-communications';

const SOSPage = () => {
  const handleEmergencyCall = () => {
    // Replace '911' with the appropriate emergency number for your region.
    Communications.phonecall('911', true);
  };

  return (
    <View>
      <Text>This is the SOS Page</Text>
      <Button title="Emergency Call" onPress={handleEmergencyCall} />
=======
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import TabBar from "./components/TabBar";


const SOSScreen = () => {

  return (
    <View style={styles.androidLarge1}>
    <View style={styles.container}>
      <Text style={styles.title}>Emergency SOS</Text>
      <TouchableOpacity style={styles.sosButton}>
        <Text style={styles.buttonText}>Call Emergency</Text>
      </TouchableOpacity>
    </View>
     <TabBar/>
>>>>>>> b0db8731cbca723d294364c34ce93a74b1c4dacf
    </View>
  );
};

<<<<<<< HEAD
export default SOSPage;
=======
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
    top: 200,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SOSScreen;
>>>>>>> b0db8731cbca723d294364c34ce93a74b1c4dacf
