import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Communications from 'react-native-communications';

const SOSScreen = () => {
  const handleEmergencyCall = () => {
    Communications.phonecall('8072395473', true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emergency SOS</Text>
      <Text style={styles.instructions}>In case of emergency, tap the button below to make an emergency call:</Text>
      <TouchableOpacity style={styles.button} onPress={handleEmergencyCall}>
        <Text style={styles.buttonText}>Emergency Call</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2', // Light gray background
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333', // Dark gray text color
  },
  instructions: {
    fontSize: 18,
    marginBottom: 30,
    textAlign: 'center',
    paddingHorizontal: 20,
    color: '#555', // Medium gray text color
  },
  button: {
    backgroundColor: '#FF0000', // Red button background color
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff', // White text color
  },
});

export default SOSScreen;
