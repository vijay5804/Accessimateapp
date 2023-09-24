import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigation } from '@react-navigation/native'; 
import { FontFamily } from './GlobalStyles';// Import useNavigation
import { useFonts, Inter_700Bold } from '@expo-google-fonts/inter';


const commonInputStyles = {
  width: '80%',
  height: 40,
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 5,
  paddingLeft: 10,
  marginBottom: 20,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff', // Set a background color
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#029EFB',
    fontSize: 40,// Change text color
  },
  input: {
    ...commonInputStyles,
    borderBottomLeftRadius: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  error: {
    color: 'red',
    marginBottom: 20,
  },
  button: {
    width: '80%',
    height: 40,
    backgroundColor: '#029EFB', // Change button background color
    borderRadius: 5,
    borderBottomLeftRadius: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    top: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white', // Change button text color
    fontSize: 18,
    fontWeight: 'bold',
  },
  linkText: {
    color: '#029EFB',
    fontSize: 16,
    marginTop: 10,
    top:10,
  },
});

const LoginScreen = () => {
  const [fontsLoaded] = useFonts({
    'Lobster-Regular': require('./assets/fonts/Lobster-Regular.ttf'),
  });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);

  // Use the useNavigation hook to access the navigation object
  const navigation = useNavigation();

  const handleLogin = async () => {
    try {
      const auth = getAuth(); // Get the auth object
      await signInWithEmailAndPassword(auth, email, password);
      
      // Successfully logged in, navigate to the homepage
      navigation.navigate('Home'); // Replace 'Home' with the name of your homepage screen
      console.log('Login successful');
    } catch (error) {
      setErrorMessage(error.message);
      console.error('Login failed', error);
    }
  };

  return (
    <View style={styles.container}>
      <Image style={{top:-20}} source={require("./assets/AccessiMate.png")}/>
      <Text style={{ fontFamily: FontFamily.interBold, fontSize: 30,top:-10,color: "#029EFB" }}>Login</Text>
      {errorMessage && <Text style={styles.error}>{errorMessage}</Text>}
      <TextInput
        placeholder="Email"
        onChangeText={(text) => setEmail(text)}
        value={email}
        style={styles.input}
      />
      <TextInput
        placeholder="Password"
        onChangeText={(text) => setPassword(text)}
        value={password}
        secureTextEntry
        style={styles.input}
      />
      <TouchableOpacity onPress={handleLogin} style={styles.button}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.linkText}>Don't have an account? Register here.</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;
