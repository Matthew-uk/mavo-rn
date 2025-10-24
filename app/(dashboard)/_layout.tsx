import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Stack, router } from 'expo-router';
// import { useAuth } from '@/context/AuthContext';
import { getCurrentUser } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';
import Animated, {
  Easing,
  FadeIn,
  FadeOut,
  SlideInRight,
  SlideOutLeft,
  SlideOutRight,
} from 'react-native-reanimated';

const DashboardLayout = () => {
  const { user, authenticated, authLoading, token } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!authenticated || !token) {
        console.log(authenticated);
        console.log(
          '❌ User not authenticated or token missing. Redirecting...',
          { authenticated, token, user },
        );
        router.replace('/(auth)');
        return;
      }

      console.log('✅ Token found, fetching user data...');
      setLoading(true);
      try {
        const userData = await getCurrentUser();
        if (!userData) {
          console.log('⚠️ User data not found. Redirecting...');
          router.replace('/(auth)');
        }
      } catch (error) {
        console.error('🔥 Error fetching user data:', error);
        router.replace('/(auth)');
      } finally {
        setLoading(false);
      }
    };

    // Only fetch user data once authLoading is false
    if (loading && token) {
      fetchUserData();
    }
  }, [authLoading, token, authenticated]);

  if (loading) {
    return (
      <Animated.View
        entering={SlideInRight.duration(500)}
        exiting={SlideOutLeft.duration(500)}
        className="flex-1 justify-center items-center"
      >
        <ActivityIndicator size="large" color="#000" />
      </Animated.View>
    );
  }

  return (
    <Animated.View
      entering={SlideInRight.duration(400)}
      //   exiting={SlideOutRight.duration(500).easing(Easing.ease)}
      className="flex-1"
    >
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="confirm-request" />
        <Stack.Screen name="request-driver" />
        <Stack.Screen name="select-plans" />
        <Stack.Screen name="personal-info" />
        <Stack.Screen name="payment-option" />
        <Stack.Screen name="profile-screen" />
        <Stack.Screen name="login-security" />
        <Stack.Screen name="promotion" />
        <Stack.Screen name="passkey-setup" />
        <Stack.Screen name="communication-preference" />
        <Stack.Screen name="messages-screen" />
        <Stack.Screen name="chat-details" />
        <Stack.Screen name="maps" />
      </Stack>
    </Animated.View>
  );
};

export default DashboardLayout;
