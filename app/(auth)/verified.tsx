import { View, Text, Image } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '@/components/Button';
import VerifiedImg from '@/assets/images/verified.png';
import Back from '@/components/Back';
import { useRouter } from 'expo-router';

const Verified = () => {
  const router = useRouter();
  const handleRoute = () => {
    router.push('/(dashboard)');
  };
  return (
    <SafeAreaView className="flex flex-col justify-between items-center h-screen px-6">
      {/* <Back /> */}
      <View className="h-[50vh] flex justify-center items-center">
        <Image source={VerifiedImg} className="h-[100px] w-[100px]" />
      </View>
      <CustomButton text="Finish" onPress={handleRoute} />
    </SafeAreaView>
  );
};

export default Verified;
