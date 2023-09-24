import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import TabBar from './components/TabBar';

const NotificationScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text>Notification Screen Content</Text>
      </View>
      <TabBar />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default NotificationScreen;
