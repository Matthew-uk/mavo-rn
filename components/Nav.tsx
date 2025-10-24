import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import Logo from '../assets/images/mavo-logo.png';

const Nav = () => {
  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.logo} resizeMode="contain" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // Add any container styles here
  },
  iconContainer: {
    position: 'absolute',
    top: 5,
    left: 5,
  },
  logo: {
    width: 90,
    height: 25,
  },
});

export default Nav;
