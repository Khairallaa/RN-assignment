import React from 'react';
import { Text } from 'react-native';

let VectorIcon = null;
try {
  // Try to require MaterialIcons from react-native-vector-icons if installed
  VectorIcon = require('react-native-vector-icons/MaterialIcons').default;
} catch (e) {
  VectorIcon = null;
}

const Icon = ({ name, size = 24, color = '#333', fallback = '🔹' }) => {
  if (VectorIcon) {
    return <VectorIcon name={name} size={size} color={color} />;
  }

  return <Text style={{ fontSize: size }}>{fallback}</Text>;
};

export default Icon;
