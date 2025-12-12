import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import Icon from './Icon';

// Icon name list (MaterialIcons) with emoji fallbacks for users without the package installed
const ICON_MAP = [
  { name: 'insert-chart', emoji: '📊' },
  { name: 'settings', emoji: '⚙️' },
  { name: 'folder', emoji: '📁' },
  { name: 'notifications', emoji: '🔔' },
  { name: 'explore', emoji: '🧭' },
  { name: 'lightbulb', emoji: '💡' },
  { name: 'lock', emoji: '🔒' },
  { name: 'trending-up', emoji: '📈' },
];

const FeatureGrid = () => {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const isTablet = width >= 768;
  const isLargeTablet = width >= 1024;

  // Determine number of columns based on breakpoint + orientation
  let numColumns = 1;
  if (isLargeTablet) numColumns = isLandscape ? 4 : 3;
  else if (isTablet) numColumns = isLandscape ? 3 : 2;
  else numColumns = isLandscape ? 2 : 1;

  const cardWidth = `${Math.floor(100 / numColumns) - 2}%`; // small gap allowance

  const iconSize = isLargeTablet ? 48 : isTablet ? 36 : 28;

  const features = Array.from({ length: ICON_MAP.length }, (_, i) => ({
    id: i,
    title: `Feature ${i + 1}`,
    iconName: ICON_MAP[i].name,
    fallback: ICON_MAP[i].emoji,
  }));

  return (
    <View style={[styles.grid, isLandscape && styles.gridLandscape]}>
      {features.map((f) => (
        <View key={f.id} style={[styles.card, { width: cardWidth }]}>
          <Icon name={f.iconName} size={iconSize} fallback={f.fallback} />
          <Text style={styles.cardText}>{f.title}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 10,
  },
  gridLandscape: {
    paddingHorizontal: 14,
  },
  card: {
    backgroundColor: '#fff',
    marginVertical: 8,
    marginHorizontal: 6,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  icon: {
    marginBottom: 8,
  },
  cardText: {
    textAlign: 'center',
    fontSize: 16,
  },
});

export default FeatureGrid;