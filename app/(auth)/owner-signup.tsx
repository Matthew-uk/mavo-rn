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
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Nav from '@/components/Nav';
import CustomSelect from '@/components/CustomSelect';
import CustomButton from '@/components/Button';
import SocialButton from '@/components/SocialButton';
import GoogleImage from './../../assets/images/google.png';
import FacebookImage from './../../assets/images/facebook.png';
import AppleImage from './../../assets/images/apple.png';
import { useRouter } from 'expo-router';
import { useNewUserStore } from '@/store/authStore';

const OwnerSignUp = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const options = [
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' },
    { label: 'Option 3', value: '3' },
    { label: 'Option 4', value: '4' },
    { label: 'Option 5', value: '5' },
  ];
  const router = useRouter();
  const { onRegister } = useAuth();
  const { setSignUpDetails, signUpDetails } = useAuth();
  const [loading, setLoading] = useState<boolean>(false);

  const handleRegister = async (email: string, password: string) => {
    setLoading(true);
    console.log('Sign up button clicked');
    console.log('Registration loading state: ', loading);

    if (setSignUpDetails) {
      setSignUpDetails({ ...signUpDetails, email, password });
    } else {
      console.error('setSignUpDetails is undefined');
    }
    try {
      setLoading(true);
      // const {email, password, role} = signUpDetails;
      if (onRegister) {
        const response = await onRegister(
          signUpDetails?.email as string,
          signUpDetails?.password as string,
          signUpDetails?.role as string,
        );
        console.log(response);
      } else {
        console.error('onRegister is undefined');
      }
      //   console.log(response);
    } catch (error) {
      console.error(error);
      alert('An error occured. Please try again');
      return;
    } finally {
      setLoading(false);
    }
    // const response = onRegister;
    // console.log(response);
    // if (!response) {
    //   alert('An error occured. Please try again');
    //   return;
    // }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <SafeAreaView className="px-6">
        <ScrollView className="min-h-screen">
          <Nav />
          <View className="h-[80vh] flex justify-center">
            <Text className="font-campton-regular text-left text-lg">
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
              onChange={(e) => setEmail(e.nativeEvent.text)}
            />
            <Text className="font-campton-regular text-left text-lg mt-4">
              Enter your Password
            </Text>
            <TextInput
              placeholder="*******"
              placeholderTextColor="#aaa"
              autoCapitalize="none"
              keyboardType="visible-password"
              autoComplete="off"
              autoCorrect={false}
              secureTextEntry
              style={styles.input}
              onChange={(e) => setPassword(e.nativeEvent.text)}
            />
            <CustomButton
              text={loading === true ? 'Loading...' : 'Create Your Account'}
              className={`${
                loading === true ? 'bg-primary/80' : 'bg-primary'
              } my-4`}
              onPress={() => handleRegister(email, password)}
            />

            {/* OR Symbol */}
            <View className="flex flex-row w-full justify-center items-center my-4">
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
                // onPress={handleRegister}
              />
              <SocialButton
                imageUrl={FacebookImage}
                text="Continue with Facebook"
                type="Facebook"
                // onPress={handleRegister}
              />
              <SocialButton
                imageUrl={AppleImage}
                text="Continue with Apple"
                type="Apple"
                // onPress={handleRegister}
              />
            </View>

            {/* <CustomSelect
            options={options}
            onSelect={(test: any) => console.log(test.value)}
          /> */}
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#fff', // Assuming 'bg-secondary' corresponds to a light gray color
    borderColor: 'var(--primary)', // Assuming 'border-primary' corresponds to a blue color
    borderWidth: 1,
    height: 45, // 14 * 4 = 56
    letterSpacing: 1, // Corresponds to 'tracking-wide'
    marginVertical: 4, // 4 * 4 = 16
    paddingHorizontal: 8, // 2 * 4 = 8
    paddingBottom: 0, // 2 * 4 = 8
    fontFamily: 'Campton-Book',
    fontSize: 18, // Assuming 'text-lg' corresponds to 18
    borderRadius: 8, // Assuming 'rounded-md' corresponds to a medium radius
  },
});

export default OwnerSignUp;
