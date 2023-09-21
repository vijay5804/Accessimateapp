import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { getAuth, signInWithCredential, GoogleAuthProvider } from '@react-native-firebase/auth';

// Initialize Firebase Authentication
const auth = getAuth();

// Initialize Google Sign-In
GoogleSignin.configure();

const SignInWithGoogle = () => {
  const handleGoogleSignIn = async () => {
    try {
      // Start the Google Sign-In process
      await GoogleSignin.hasPlayServices();
      const { idToken } = await GoogleSignin.signIn();
      
      // Create a GoogleAuthProvider credential
      const googleCredential = GoogleAuthProvider.credential(idToken);

      // Sign in with the Google credential
      await signInWithCredential(auth, googleCredential);

      // Successful sign-in, you can navigate or perform other actions here
      console.log('Google Sign-In successful');
    } catch (error) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log('Google Sign-In canceled');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        console.log('Google Sign-In is already in progress');
      } else {
        console.error('Google Sign-In failed', error);
      }
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleGoogleSignIn} style={styles.button}>
        <Text style={styles.buttonText}>Sign In with Google</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
});

export default SignInWithGoogle;
