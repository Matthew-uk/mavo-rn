import {
  View,
  Text,
  StatusBar,
  TextInput,
  Button,
  Pressable,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Nav from '@/components/Nav';
import CustomSelect from '@/components/CustomSelect';
import CustomButton from '@/components/Button';
import SocialButton from '@/components/SocialButton';
import GoogleImage from './../../assets/images/google.png';
import FacebookImage from './../../assets/images/facebook.png';
import AppleImage from './../../assets/images/apple.png';
import { useRouter } from 'expo-router';

const DriverSignUp = () => {
  const options = [
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' },
    { label: 'Option 3', value: '3' },
    { label: 'Option 4', value: '4' },
    { label: 'Option 5', value: '5' },
  ];
  const router = useRouter();

  const handleRouting = () => {
    router.push('/(driver)');
  };

  return (
    <SafeAreaView className="px-6">
      <ScrollView className="min-h-screen">
        <Nav />
        <View className="h-[80vh] flex justify-center">
          <Text className="font-campton-semi-bold text-center text-3xl">
            Enter your Email
          </Text>
          <TextInput
            placeholder="mavo@gmail.com"
            placeholderTextColor="#aaa"
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="off"
            autoCorrect={false}
            style={styles.input}
          />
          <CustomButton text="Sign In" onPress={handleRouting} />

          {/* OR Symbol */}
          <View className="mt-4 flex flex-row w-full justify-center items-center my-4">
            <View className="bg-gray-500 h-[0.1rem] w-[40%]"></View>
            <Text className="text-primary text-center px-4">OR</Text>
            <View className="bg-gray-500 h-[0.1rem] w-[40%]"></View>
          </View>

          {/* Sign up with Others */}
          <View className="flex gap-4">
            <SocialButton
              imageUrl={GoogleImage}
              text="Continue with Google"
              type="Google"
              onPress={handleRouting}
            />
            <SocialButton
              imageUrl={FacebookImage}
              text="Continue with Facebook"
              type="Facebook"
              onPress={handleRouting}
            />
            <SocialButton
              imageUrl={AppleImage}
              text="Continue with Apple"
              type="Apple"
              onPress={handleRouting}
            />
          </View>

          {/* <CustomSelect
            options={options}
            onSelect={(test: any) => console.log(test.value)}
          /> */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#E0E0E0', // Assuming 'bg-secondary' corresponds to a light gray color
    borderColor: 'var(--primary)', // Assuming 'border-primary' corresponds to a blue color
    borderWidth: 1,
    height: 56, // 14 * 4 = 56
    letterSpacing: 1, // Corresponds to 'tracking-wide'
    marginVertical: 16, // 4 * 4 = 16
    paddingHorizontal: 8, // 2 * 4 = 8
    paddingBottom: 0, // 2 * 4 = 8
    fontFamily: 'Campton-Book',
    fontSize: 18, // Assuming 'text-lg' corresponds to 18
    borderRadius: 8, // Assuming 'rounded-md' corresponds to a medium radius
  },
});

export default DriverSignUp;
