import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { ChevronLeft } from 'react-native-feather';
import GoogleImg from '@/assets/images/google.png';
import FacebookImg from '@/assets/images/facebook.png';
import AppleImg from '@/assets/images/apple.png';

export default function LoginSecurityScreen() {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="p-4">
        <TouchableOpacity
          className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
          onPress={() => router.back()}
        >
          <ChevronLeft width={20} height={20} color="#000" />
        </TouchableOpacity>
      </View>

      <View className="px-4 mt-4">
        <Text className="font-campton-semi-bold text-3xl font-bold">
          Login & Security
        </Text>

        <View className="mt-6">
          <Text className="font-campton-medium text-lg font-semibold">
            Passkeys
          </Text>
          <TouchableOpacity
            className="mt-2"
            onPress={() => router.navigate('/')}
          >
            <Text className="font-campton-regular text-green-600">
              Setup your Passkey
            </Text>
          </TouchableOpacity>
        </View>

        <View className="mt-8">
          <Text className="font-campton-medium text-lg font-semibold">
            Other Login Options
          </Text>

          <TouchableOpacity className="flex-row justify-between items-center mt-4 p-4 border border-gray-200 rounded-lg">
            <View className="flex-row items-center">
              <Image source={GoogleImg} className="w-6 h-6" />
              <Text className="font-campton-regular text-lg ml-4">Google</Text>
            </View>
            <Text className="font-campton-regular text-green-600">Link</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row justify-between items-center mt-4 p-4 border border-gray-200 rounded-lg">
            <View className="flex-row items-center">
              <Image source={FacebookImg} className="w-6 h-6" />
              <Text className="font-campton-regular text-lg ml-4">
                Facebook
              </Text>
            </View>
            <Text className="font-campton-regular text-green-600">Link</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row justify-between items-center mt-4 p-4 border border-gray-200 rounded-lg">
            <View className="flex-row items-center">
              <Image source={AppleImg} className="w-6 h-6" />
              <Text className="font-campton-regular text-lg ml-4">Apple</Text>
            </View>
            <Text className="font-campton-regular text-green-600">Link</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
