import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './LoginComponent';
import HomeScreen from './HomeScreen';
import RegisterScreen from './RegisterComponent';
import { initializeApp } from 'firebase/app';
import ProfileScreen from './ProfileScreen';
import NotificationScreen from './NotificationScreen';
import LocationScreen from './LocationScreen';
import BoardingScreen from './BoardingScreen';
import SOSScreen from './SOSScreen';
import VolunteerScreen from './VolunteerScreen';
import CommunityScreen from './CommunityScreen';
import TravelScreen from './TravelScreen';

const firebaseConfig = {
  apiKey: "AIzaSyCedB-4LvtpQwsOzg2Gl2VjASlMsS34Y7o",
  authDomain: "disablity-app.firebaseapp.com",
  projectId: "disablity-app",
  storageBucket: "disablity-app.appspot.com",
  messagingSenderId: "691320428394",
  appId: "1:691320428394:web:c0408d35d785b3d2897713"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Notification" component={NotificationScreen} />
        <Stack.Screen name="Location" component={LocationScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Home" component={HomeScreen} /> 
        <Stack.Screen name="Board" component={BoardingScreen} />
        <Stack.Screen name="Sos" component={SOSScreen} />
        <Stack.Screen name="Volunteer" component={VolunteerScreen} />
        <Stack.Screen name="Community" component={CommunityScreen} />
        <Stack.Screen name="Travel" component={TravelScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
