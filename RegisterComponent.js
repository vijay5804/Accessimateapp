import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigation } from '@react-navigation/native';
import { useFonts, Lobster } from '@expo-google-fonts/inter'; // Import useNavigation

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
    color: 'blue', // Change text color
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
    top:10,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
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

const RegisterScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);
  const [fontsLoaded] = useFonts({
    'Lobster-Regular': require('./assets/fonts/Lobster-Regular.ttf'),
  });
  // Use the useNavigation hook to access the navigation object
  const navigation = useNavigation();

  const handleRegister = async () => {
    try {
      // Check if passwords match
      if (password !== confirmPassword) {
        setErrorMessage('Passwords do not match');
        return;
      }

      const auth = getAuth(); // Get the auth object
      await createUserWithEmailAndPassword(auth, email, password);

      // Successful registration, navigate to the homepage or login screen
      navigation.navigate('Board'); // Replace 'Home' with the name of your homepage screen
      console.log('Registration successful');
    } catch (error) {
      // Handle registration error
      setErrorMessage(error.message);
      console.error('Registration failed', error);
    }
  };

  return (
    <View style={styles.container}>
      <Image style={{top:-20}} source={require("./assets/AccessiMate.png")}/>
      <Text style={{ fontFamily: 'Lobster-Regular', fontSize: 30,top:-10,color: "#029EFB" }}>Register</Text>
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
      <TextInput
        placeholder="Confirm Password"
        onChangeText={(text) => setConfirmPassword(text)}
        value={confirmPassword}
        secureTextEntry
        style={styles.input}
      />
      <TouchableOpacity onPress={handleRegister} style={styles.button}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.linkText}>Already have an account? Login here.</Text>
      </TouchableOpacity>
    </View>
  );
};

export default RegisterScreen;
