import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import TabBar from './components/TabBar';

const CommunityScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text>Not Yet Initiated</Text>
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

export default CommunityScreen;
