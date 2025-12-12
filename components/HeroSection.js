import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';

const HeroSection = () => {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const isTablet = width >= 768;
  const isLargeTablet = width >= 1024;

  const containerStyle = isLargeTablet
    ? styles.heroLargeTablet
    : isTablet
    ? styles.heroTablet
    : styles.heroMobile;

  return (
    <View style={[containerStyle, isLandscape && styles.landscape]}>
      <Text style={[styles.title, isLargeTablet && styles.titleLarge]}>Welcome to the Dashboard</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  heroMobile: {
    flexDirection: 'column',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f7f7f7',
  },
  heroTablet: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    justifyContent: 'space-around',
    backgroundColor: '#f5f9ff',
  },
  heroLargeTablet: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 32,
    justifyContent: 'space-between',
    backgroundColor: '#eef6ff',
  },
  landscape: {
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  titleLarge: {
    fontSize: 32,
  },
});

export default HeroSection;