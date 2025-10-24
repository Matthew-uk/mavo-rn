import Back from '@/components/Back';
import CustomButton from '@/components/Button';
import { useRouter } from 'expo-router';
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const OTPPage: React.FC = () => {
  const [otp, setOtp] = useState<string[]>(['', '', '', '']); // Array to store each digit
  const inputs = useRef<TextInput[]>([]); // Refs for each TextInput
  const router = useRouter();

  // Handle OTP input change
  const handleOtpChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return; // Allow only numeric input

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus the next input
    if (value && index < 3) {
      inputs.current[index + 1].focus();
    }
  };

  // Handle backspace press
  const handleBackspace = (index: number) => {
    if (index > 0 && !otp[index]) {
      inputs.current[index - 1].focus();
    }
  };

  // Handle OTP submission
  const handleSubmit = () => {
    const code = otp.join('');
    if (code.length === 4) {
      router.push('/(auth)/profile');
      Alert.alert('OTP Submitted', `Your OTP is: ${code}`);
    } else {
      Alert.alert('Invalid OTP', 'Please enter a 4-digit code.');
    }
  };

  const handlePaste = (event: NativeSyntheticEvent<{ text: string }>) => {
    const pastedText = event.nativeEvent.text.trim(); // Get the pasted text
    if (pastedText.length === 4 && !isNaN(Number(pastedText))) {
      const newOtp = pastedText.split(''); // Split the pasted text into an array
      setOtp(newOtp); // Update the OTP state
      inputs.current[3].focus(); // Move focus to the last input
    } else {
      Alert.alert('Invalid OTP', 'Please paste a valid 4-digit code.');
    }
  };

  return (
    <SafeAreaView className="flex flex-col p-6">
      <Back className="mb-4" />
      <Text className="font-campton-semi-bold text-4xl mb-8">
        Enter the Code
      </Text>
      <Text className="font-campton-regular text-lg mb-4">
        Enter the 4-digit verification code sent to your registered email.
      </Text>
      <View className="flex flex-row justify-between w-full px-0 mb-4">
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            className="w-[70px] h-[70px] bg-[#f3f3f3] border border-gray-300 rounded-md text-center text-2xl mx-[5px] focus:border-primary"
            keyboardType="numeric"
            maxLength={1}
            value={digit}
            // onPaste={handlePaste}
            placeholder="0"
            onChangeText={(value) => handleOtpChange(index, value)}
            onKeyPress={({
              nativeEvent,
            }: NativeSyntheticEvent<TextInputKeyPressEventData>) => {
              if (nativeEvent.key === 'Backspace') {
                handleBackspace(index);
              }
            }}
            ref={(ref) => {
              if (ref) {
                inputs.current[index] = ref;
              }
            }}
          />
        ))}
      </View>
      <View>
        <Text className="font-campton-regular text-lg">Resend code in 18</Text>
      </View>
      <CustomButton text="Submit" onPress={handleSubmit} />
    </SafeAreaView>
  );
};

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//     backgroundColor: '#f5f5f5',
//     // className: '',
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },
//   otpContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 20,
//   },
//   otpInput: {
//     width: 60,
//     height: 60,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 10,
//     textAlign: 'center',
//     fontSize: 24,
//     marginHorizontal: 5,
//     // className: 'w-[60px] h-[60px] border border-gray-300 rounded-md text-center text-2xl mx-[5px]',
//   },
//   button: {
//     width: '100%',
//     padding: 15,
//     backgroundColor: '#007bff',
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
// });

export default OTPPage;
