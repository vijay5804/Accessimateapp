import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Appbar, Card, List, Divider } from 'react-native-paper';

const HomePage = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="AccessiMate" />
        <Appbar.Action
          icon="account-circle"
          onPress={() => navigation.navigate('Profile')}
        />
      </Appbar.Header>

      <Card>
        <Card.Title title="Accessibility Database" />
        <Card.Content>
          {/* Add content and functionality for the Accessibility Database section */}
        </Card.Content>
      </Card>

      <Card>
        <Card.Title title="Indoor Navigation" />
        <Card.Content>
          {/* Add content and functionality for the Indoor Navigation section */}
        </Card.Content>
      </Card>

      {/* Add more sections for Navigation, Communication Assistance, Real-Time Info, etc. */}
      
      <Divider style={styles.divider} />

      <List.Section>
        <List.Item
          title="Personalized Profile"
          left={() => <List.Icon icon="account-circle" />}
          onPress={() => navigation.navigate('Profile')}
        />
        <List.Item
          title="Settings and Preferences"
          left={() => <List.Icon icon="settings" />}
          onPress={() => navigation.navigate('Settings')}
        />
        {/* Add more list items for other options */}
      </List.Section>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  divider: {
    marginVertical: 10,
  },
});

export default HomePage;
