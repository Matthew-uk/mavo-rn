import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { ChevronLeft, Check, Zap } from 'react-native-feather';

export default function PasskeySetupScreen() {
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

      <View className="flex-1 px-4 items-center">
        <Image
          source={{
            uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Home-9-k1CIFLfjJrKpXFduAI6RwIjsq9W9AN.png',
          }}
          className="w-40 h-40 mt-8"
          resizeMode="contain"
        />

        <Text className="text-lg font-semibold text-center mt-8">
          Passkeys uses the same method of Unlocking your Phone
        </Text>

        <View className="w-full mt-8">
          <View className="flex-row items-center py-6 border-b border-gray-200">
            <View className="w-10 h-10 rounded-lg items-center justify-center border-2 border-green-500">
              {/* <Fingerprint width={24} height={24} color="#10b981" /> */}
            </View>
            <Text className="text-lg ml-4">Sign in Using Biometrics</Text>
          </View>

          <View className="flex-row items-center py-6 border-b border-gray-200">
            <View className="w-10 h-10 rounded-full bg-green-500 items-center justify-center">
              <Check width={24} height={24} color="#fff" />
            </View>
            <Text className="text-lg ml-4">Syncs across your Devices</Text>
          </View>

          <View className="flex-row items-center py-6 border-b border-gray-200">
            <View className="w-10 h-10 rounded-full items-center justify-center">
              <Zap width={24} height={24} color="#10b981" />
            </View>
            <Text className="text-lg ml-4">Instant and Secure</Text>
          </View>
        </View>

        <TouchableOpacity
          className="w-full bg-green-900 rounded-lg py-4 mt-auto mb-8"
          onPress={() => router.back()}
        >
          <Text className="text-center text-white font-semibold">
            Setup your passkey
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
