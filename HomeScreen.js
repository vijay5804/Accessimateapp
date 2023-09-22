import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Container, Header, Content, Card, CardItem, Text, Button, Icon } from 'native-base';

const HomePage = ({ navigation }) => {
  return (
    <Container>
      <Header>
        <Text>AccessiMate</Text>
        <Button transparent onPress={() => navigation.navigate('Profile')}>
          <Icon name="person" />
        </Button>
      </Header>
      <Content padder>
        <Card>
          <CardItem header>
            <Text>Accessibility Database</Text>
          </CardItem>
          <CardItem>
            {/* Add content and functionality for the Accessibility Database section */}
          </CardItem>
        </Card>

        <Card>
          <CardItem header>
            <Text>Indoor Navigation</Text>
          </CardItem>
          <CardItem>
            {/* Add content and functionality for the Indoor Navigation section */}
          </CardItem>
        </Card>

        {/* Add more sections for Navigation, Communication Assistance, Real-Time Info, etc. */}

        <Button
          block
          onPress={() => navigation.navigate('Community')}
          style={styles.button}
        >
          <Text>Join the Community</Text>
        </Button>
      </Content>
    </Container>
  );
};

const styles = StyleSheet.create({
  button: {
    marginVertical: 20,
  },
});

export default HomePage;
