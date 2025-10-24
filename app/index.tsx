import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import Nav from '@/components/Nav';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RadioButton from '@/components/RadioButton';
import CustomButton from '@/components/Button';
import { Link, useRouter } from 'expo-router'; // Use `useRouter` from expo-router
import Animated, { FadeInLeft, SlideInLeft } from 'react-native-reanimated';
// import { useAuth } from '@/context/AuthContext';
import { useNewUserStore } from '@/store/authStore';

const options = [
  {
    label: "I'm a Car Owner, hiring a driver",
    value: 'car_owner',
    icon: <FontAwesome5 name="car" size={27} color="black" />,
  },
  {
    label: "I'm a Driver, Looking for work",
    value: 'driver',
    icon: <MaterialCommunityIcons name="steering" size={27} color="black" />,
  },
];

export default function Index() {
  const { setRole } = useNewUserStore();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const router = useRouter(); // Use `useRouter` instead of `useNavigation`
  //   useEffect(() => {
  //     router.push('/(auth)/login');
  //   }, []);

  const handleSelect = (value: string) => {
    setSelectedOption(value);
    // if (setSignUpDetails) {
    //   setSignUpDetails({ role: value });
    //   console.log(signUpDetails);
    //   console.log(signUpDetails);
    // }
  };

  const handleRouting = () => {
    if (selectedOption === 'car_owner') {
      setRole('car_owner');
      router.push('/(auth)/owner-signup'); // Replace with your actual route
    } else if (selectedOption === 'driver') {
      setRole('driver');
      router.push('/(auth)/driver-signup'); // Replace with your actual route
    }
  };

  return (
    <SafeAreaView>
      <View className="flex h-screen p-6">
        <Nav />
        <Text className="text-[1.9rem] text-center font-campton-medium my-12 px-12">
          Join as a Car Owner or Driver
        </Text>
        <View>
          <View className="radio-container mb-8">
            <RadioButton
              options={options}
              selectedOption={selectedOption}
              onSelect={handleSelect}
            />
            {selectedOption ? (
              <Text className="mt-5 text-lg font-campton-medium">
                I am a{' '}
                {selectedOption.toLowerCase() === 'car_owner'
                  ? 'Car Owner'
                  : 'Driver'}
              </Text>
            ) : null}
          </View>
          <CustomButton
            text={
              selectedOption && selectedOption.toLowerCase() === 'car_owner'
                ? 'Join as a car owner'
                : 'Join as a Driver'
            }
            disabled={selectedOption === null}
            onPress={handleRouting} // Use the handleRouting function
          />
        </View>
        <View className="mt-4 flex flex-row justify-center">
          <Text className="font-campton-regular text-center text-lg">
            Already have an account?{' '}
          </Text>
          <Link href={'/(auth)'} className="text-primary">
            <Text className="font-campton-semi-bold text-lg">Log in</Text>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}
