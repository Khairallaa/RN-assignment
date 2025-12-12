import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import HeroSection from './components/HeroSection';
import FeatureGrid from './components/FeatureGrid';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        <HeroSection />
        <FeatureGrid />
      </ScrollView>
    </SafeAreaView>
  );
};

export default App;