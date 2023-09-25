import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import Communications from 'react-native-communications';

const SOSScreen = () => {
  const handleEmergencyCall = () => {
    Communications.phonecall('8072395473', true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SOS Page</Text>
      <Text style={styles.instructions}>In case of emergency, tap the button below to make an emergency call:</Text>
      <Button title="Emergency Call" onPress={handleEmergencyCall} color="#FF0000" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  instructions: {
    fontSize: 16,
    marginBottom: 20,
  },
});

export default SOSScreen;
