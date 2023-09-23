import React from 'react';
import { Header, Icon } from 'react-native-elements';

const NavBar = () => {
  return (
    <Header
      containerStyle={{
        backgroundColor: '#fff', // Background color of the navigation bar
        justifyContent: 'space-around', // Align items horizontally
      }}
      leftComponent={
        <Icon
          name="menu" // Icon name (you can use any valid icon name)
          type="material" // Icon type (material, font-awesome, etc.)
          color="#333" // Icon color
          onPress={() => {
            // Handle left icon press (e.g., open a drawer)
          }}
        />
      }
      centerComponent={{
        text: 'Your App Name', // Title text
        style: { color: '#333', fontSize: 18, fontWeight: 'bold' }, // Style for the title
      }}
      rightComponent={
        <Icon
          name="search" // Icon name for the right component
          type="material" // Icon type
          color="#333" // Icon color
          onPress={() => {
            // Handle right icon press (e.g., open search)
          }}
        />
      }
    />
  );
};

export default NavBar;
