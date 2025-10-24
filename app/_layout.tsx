// app/_layout.tsx
import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useFonts } from 'expo-font';
import './globals.css';

import SplashVideoScreen from './SplashVideoScreen';
import { useAuthStore } from '@/store/authStore';
import Animated, {
  Easing,
  FadeIn,
  FadeOut,
  SlideInRight,
} from 'react-native-reanimated';

export default function Layout() {
  const [showLoader, setShowLoader] = useState(true);

  const [fontsLoaded] = useFonts({
    'Montserrat-Regular': require('../assets/fonts/Montserrat-Regular.ttf'),
    'Montserrat-Bold': require('../assets/fonts/Montserrat-Bold.ttf'),
    'Montserrat-ExtraBold': require('../assets/fonts/Montserrat-ExtraBold.ttf'),
    'Montserrat-Medium': require('../assets/fonts/Montserrat-Medium.ttf'),
    'Campton-Thin': require('../assets/fonts/CamptonThin.otf'),
    'Campton-Light': require('../assets/fonts/CamptonLight.otf'),
    'Campton-Book': require('../assets/fonts/CamptonBook.otf'),
    'Campton-Medium': require('../assets/fonts/CamptonMedium.otf'),
    'Campton-Bold': require('../assets/fonts/CamptonBold.otf'),
    'Campton-ExtraBold': require('../assets/fonts/CamptonExtraBold.otf'),
    'Campton-SemiBold': require('../assets/fonts/CamptonSemiBold.otf'),
  });

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowLoader(false);
    }, 6000); // same as splash screen video duration
    return () => clearTimeout(timeout);
  }, []);

  if (!fontsLoaded) return null;

  return <LayoutContent showLoader={showLoader} />;
}

function LayoutContent({ showLoader }: { showLoader: boolean }) {
  const router = useRouter();
  const { authenticated, authLoading, loadToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, []);

  useEffect(() => {
    if (!authLoading && !showLoader) {
      if (authenticated) {
        console.log('✅ Authenticated: redirecting to /dashboard');
        router.replace('/(dashboard)');
      } else {
        console.log('⛔ Not authenticated: redirecting to /');
        return;
      }
    }
  }, [authenticated, authLoading, showLoader]);

  if (authLoading || showLoader) {
    console.log('🎬 Showing splash video screen');
    return (
      <View className="flex-1 justify-center items-center">
        <SplashVideoScreen />
      </View>
    );
  }

  return (
    <Animated.View
      entering={SlideInRight.duration(400)}
      exiting={FadeOut.duration(1000).easing(Easing.ease)}
      className="flex-1"
    >
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(dashboard)" />
        <Stack.Screen name="(auth)" />
      </Stack>
    </Animated.View>
  );
}
