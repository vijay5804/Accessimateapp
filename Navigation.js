import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomePage from './HomePage'; // Your home page component

const Stack = createStackNavigator();

const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomePage}
          options={{ title: 'AccessiMate' }}
        />
        {/* Add other screens and their components here */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
