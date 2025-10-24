import { router, useRouter } from 'expo-router';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import {
  ChevronLeft,
  CreditCard,
  Plus,
  ChevronRight,
} from 'react-native-feather';

export default function PaymentOptionsScreen({
  navigation,
}: {
  navigation: any;
}) {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center p-4">
        <TouchableOpacity
          className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
          onPress={() => router.back()}
        >
          <ChevronLeft width={20} height={20} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-4">
        <Text className="font-campton-regular text-2xl font-bold mt-2 mb-6">
          Payment Options
        </Text>

        <Text className="font-campton-regular text-lg font-semibold mb-2">
          Payment Terms
        </Text>

        <View className="flex-row items-center mb-4">
          <Text className="font-campton-regular text-gray-700">Fare</Text>
          <View className="bg-gray-200 rounded-full px-3 py-1 ml-3">
            <Text className="font-campton-regular text-xs">Monthly</Text>
          </View>
        </View>

        <View className="flex-row justify-between items-center py-4 border-b border-gray-100">
          <View className="flex-row items-center">
            <CreditCard width={20} height={20} color="#333" />
            <Text className="font-campton-regular ml-4">Card</Text>
          </View>
          <View>
            <Text className="font-campton-regular text-green-500">✓</Text>
          </View>
        </View>

        <TouchableOpacity
          className="flex-row items-center py-4 mt-4"
          onPress={() => navigation.navigate('SelectPlan')}
        >
          <Plus width={20} height={20} color="#333" />
          <Text className="font-campton-regular ml-4">Add Payment Method</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-row justify-between items-center py-4 mt-8 border-t border-b border-gray-100"
          onPress={() => navigation.navigate('SelectPlan')}
        >
          <View className="flex-row items-center">
            <CreditCard width={20} height={20} color="#333" />
            <Text className="font-campton-regular ml-4">Bank transfer</Text>
          </View>
          <ChevronRight width={20} height={20} color="#333" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
