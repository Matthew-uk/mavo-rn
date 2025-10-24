import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';

const DashboardLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      {/* <Stack.Screen name="request-driver" /> */}
      {/* <Stack.Screen name="details" />
      <Stack.Screen name="login" />
      <Stack.Screen name="owner-signup" />
      <Stack.Screen name="driver-signup" /> */}
    </Stack>
  );
};

export default DashboardLayout;
