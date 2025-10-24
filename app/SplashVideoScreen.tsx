// app/SplashVideoScreen.tsx
import React, { useEffect } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { Video } from 'expo-av';
import * as SplashScreen from 'expo-splash-screen';
import MavoVideo from '@/assets/video/mavo-loader.mp4';
import Animated, {
  Easing,
  FadeIn,
  FadeOut,
  SlideInLeft,
} from 'react-native-reanimated';

SplashScreen.preventAutoHideAsync();

export default function SplashVideoScreen() {
  const handleVideoFinish = async () => {
    console.log('✅ Video finished');
    await SplashScreen.hideAsync();
  };
  useEffect(() => {
    const handleCallVideo = async () => {
      await SplashScreen.hideAsync();
      console.log('✅ Video started!');
    };
    handleCallVideo();
  }, []);

  return (
    <Animated.View
      entering={SlideInLeft.duration(600)}
      style={styles.container}
      className="w-full h-full"
    >
      <StatusBar barStyle="light-content" />
      <Video
        source={MavoVideo}
        style={styles.video}
        shouldPlay
        isMuted
        resizeMode="cover"
        isLooping={false}
        onPlaybackStatusUpdate={(status: any) => {
          if (status.didJustFinish) {
            handleVideoFinish();
          }
        }}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
});
