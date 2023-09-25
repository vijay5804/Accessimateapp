import React from 'react';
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
    </View>
  );
};

export default SOSPage;
