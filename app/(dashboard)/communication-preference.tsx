import { useRouter } from 'expo-router';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { ChevronLeft } from 'react-native-feather';

export default function CommunicationPreferencesScreen() {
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
        <Text className="text-3xl font-bold">Communication Prefernces</Text>

        <TouchableOpacity
          className="py-6 border-b border-gray-200"
          onPress={() => router.replace('/')}
        >
          <Text className="text-lg">Promotions & Tips</Text>
        </TouchableOpacity>

        <TouchableOpacity className="py-6 border-b border-gray-200">
          <Text className="text-lg">Mavo's Product</Text>
        </TouchableOpacity>

        <TouchableOpacity className="py-6 border-b border-gray-200">
          <Text className="text-lg">Suggestions</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
