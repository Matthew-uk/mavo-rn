import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
} from 'react-native';
import {
  ChevronLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Edit2,
} from 'react-native-feather';

export default function PersonalInfoScreen() {
  const router = useRouter();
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
        <Text className="font-campton-semi-bold text-2xl font-bold mt-2 mb-6">
          Personal Information
        </Text>

        <View className="items-center mb-8">
          <Image
            source={{
              uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bookings-3-KLrdQbkfXDPaTIEQMBq3iqv0abMIJt.png',
            }}
            className="w-24 h-24 rounded-full bg-yellow-300"
          />
          <TouchableOpacity className="absolute bottom-0 right-1/3 bg-white rounded-full p-1 border border-gray-200">
            <Edit2 width={16} height={16} color="#000" />
          </TouchableOpacity>
        </View>

        <View className="border-b border-gray-100 py-4">
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              <User width={20} height={20} color="#333" />
              <Text className="font-campton-regular ml-4">Ibrahim Yusuf</Text>
            </View>
            <TouchableOpacity>
              <Text className="font-campton-regular text-blue-500">Edit</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="border-b border-gray-100 py-4">
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              <Phone width={20} height={20} color="#333" />
              <Text className="font-campton-regular ml-4">+2349123456789</Text>
            </View>
            <TouchableOpacity>
              <Text className="font-campton-regular text-blue-500">Edit</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="border-b border-gray-100 py-4">
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              <Mail width={20} height={20} color="#333" />
              <Text className="font-campton-regular ml-4">
                ibrahimyusuf@mavo.com
              </Text>
            </View>
            <TouchableOpacity>
              <Text className="font-campton-regular text-blue-500">Edit</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="border-b border-gray-100 py-4">
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              <MapPin width={20} height={20} color="#333" />
              <Text className="font-campton-regular ml-4">
                Sheraton Hotels Abuja
              </Text>
            </View>
            <TouchableOpacity>
              <Text className="font-campton-regular text-blue-500">Edit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
