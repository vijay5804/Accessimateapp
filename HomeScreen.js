import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Appbar, Card, Divider, List, Avatar, Button } from 'react-native-paper';

const HomePage = ({ navigation }) => {
  // Replace with user data or default avatar
  const userProfileImage = require('./assets/splash.png');

  return (
    <ScrollView style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="AccessiMate" />
        <Appbar.Action
          icon="account-circle"
          onPress={() => navigation.navigate('Profile')}
        />
      </Appbar.Header>

      <Card style={styles.card}>
        <Card.Content>
          <Avatar.Image
            size={64}
            source={userProfileImage}
            style={styles.profileImage}
          />
          <List.Item
            title="Welcome, [User Name]" // Replace with user's name
            description="Your Accessibility Companion"
            left={(props) => <List.Icon {...props} icon="account-circle" />}
          />
          <Divider style={styles.divider} />
          <Button
            mode="contained"
            onPress={() => navigation.navigate('EditProfile')}
            style={styles.button}
            labelStyle={styles.buttonLabel}
          >
            Edit Profile
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Accessibility Database" />
        <Card.Content>
          {/* Add content and functionality for the Accessibility Database section */}
          <Button
            mode="text"
            onPress={() => navigation.navigate('NearbyLocations')}
            style={styles.cardLink}
            labelStyle={styles.cardLinkLabel}
          >
            View Nearby Accessible Locations
          </Button>
          {/* Add more options as needed */}
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Indoor Navigation" />
        <Card.Content>
          {/* Add content and functionality for the Indoor Navigation section */}
          <Button
            mode="text"
            onPress={() => navigation.navigate('IndoorNavigation')}
            style={styles.cardLink}
            labelStyle={styles.cardLinkLabel}
          >
            Start Indoor Navigation
          </Button>
          {/* Add more options as needed */}
        </Card.Content>
      </Card>

      {/* Add more cards for other features */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 16,
    elevation: 4,
  },
  profileImage: {
    alignSelf: 'center',
    marginTop: -32,
  },
  divider: {
    marginVertical: 16,
  },
  button: {
    marginVertical: 8,
    backgroundColor: '#007bff', // Button background color
  },
  buttonLabel: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardLink: {
    marginVertical: 8,
  },
  cardLinkLabel: {
    color: '#007bff', // Link text color
  },
});

export default HomePage;
