import { View, Text } from 'react-native';
import Octicons from '@expo/vector-icons/Octicons';
import React from 'react';
import { useRouter } from 'expo-router';

interface BackInterface {
  className?: string;
  size?: number;
}
const Back: React.FC<BackInterface> = ({ className, size }) => {
  const router = useRouter();
  return (
    <Octicons
      name="chevron-left"
      size={size ? size : 28}
      color="black"
      className={`${className}`}
      onPress={() => router.back()}
    />
  );
};

export default Back;
