import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import TabBar from './components/TabBar';

const ProfileScreen = () => {
  const [user, setUser] = useState({
    name: 'Ishwarya S',
    email: 'ishwaryas@gmail.com',
    bio: 'A passionate developer and explorer.',
    profileImage: require('./assets/Volunteer.png'), // Replace with the user's profile image
    disability: 'Wheelchair User', // Specific disability information
    assistiveDevices: ['Wheelchair', 'Voice Assistant'], // List of assistive devices
    emergencyContact: 'Emergency Contact Name', // Emergency contact details
    // Add more user information as needed
  });

  const handleEditProfile = () => {
    // Implement navigation to the Edit Profile screen
    // Example: navigation.navigate('EditProfile');
  };

  return (
    <>
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image source={user.profileImage} style={styles.profileImage} />
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.bio}>{user.bio}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Disability</Text>
        <Text style={styles.disability}>{user.disability}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Assistive Devices</Text>
        {user.assistiveDevices.map((device, index) => (
          <Text key={index} style={styles.device}>
            - {device}
          </Text>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Emergency Contact</Text>
        <Text style={styles.emergencyContact}>{user.emergencyContact}</Text>
      </View>

      {/* Additional sections and user information can be added here */}

      <TouchableOpacity onPress={handleEditProfile} style={styles.editButton}>
        <Text style={styles.editButtonText}>Edit Profile</Text>
      </TouchableOpacity>
    </ScrollView>
    <TabBar style={[styles.TabBar]}/>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    top: -50,
    flex: 1,
    height: "100%",
    backgroundColor: '#ffffff',
  },
  TabBar: {
    top:150,
  },
  header: {
    alignItems: 'center',
    paddingTop: 40,
  },
  profileImage: {
    width: 100,
    height: 100,
    aspectRatio: 1, // Set aspect ratio to maintain correct size
    borderRadius: 100,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
  },
  email: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
  },
  section: {
    marginTop: 20,
    marginLeft: 20,
    marginRight: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  bio: {
    fontSize: 16,
  },
  disability: {
    fontSize: 16,
  },
  device: {
    fontSize: 16,
    marginLeft: 20,
  },
  emergencyContact: {
    fontSize: 16,
  },
  editButton: {
    backgroundColor: '#029EFB',
    padding: 12,
    borderRadius: 5,
    alignSelf: 'center',
    marginTop: 20,
  },
  editButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProfileScreen;
