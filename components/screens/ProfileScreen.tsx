import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import {
  Star,
  Shield,
  User,
  CreditCard,
  AlertTriangle,
  Lock,
  Settings,
  Globe,
  MessageSquare,
  HelpCircle,
  Headphones,
  LogOut,
} from 'react-native-feather';

export default function ProfileScreen({ navigation }: { navigation: any }) {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        {/* Profile Header */}
        <View className="items-center mt-6">
          <Image
            source={{
              uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Profile%20Screen-QlVZH4I955kn5x4sHLT6QRURwrDsBH.png',
            }}
            className="w-20 h-20 rounded-full bg-yellow-300"
          />
          <Text className="text-xl font-semibold mt-2">Ibrahim Yusuf</Text>
          <View className="flex-row items-center mt-1">
            <Star width={16} height={16} fill="#FFD700" stroke="#FFD700" />
            <Text className="text-sm ml-1">4.1 Ratings</Text>
          </View>
          <View className="bg-green-100 rounded-full px-4 py-1 mt-2">
            <Text className="text-green-600 text-sm">Verified</Text>
          </View>
        </View>

        {/* Account Update Banner */}
        <View className="bg-blue-50 mx-4 my-4 p-4 rounded-lg">
          <View className="flex-row">
            <View className="bg-green-800 w-10 h-10 rounded-full items-center justify-center">
              <Shield width={20} height={20} color="white" />
            </View>
            <View className="ml-3">
              <Text className="font-semibold">Let's Update your account</Text>
              <Text className="text-gray-500 text-sm">
                Improve your account experience
              </Text>
              <Text className="font-semibold text-sm mt-1">
                4 New Suggestions
              </Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View className="px-4">
          <TouchableOpacity
            className="flex-row items-center py-4 border-b border-gray-100"
            onPress={() => navigation.navigate('PersonalInfo')}
          >
            <User width={24} height={24} color="#333" />
            <Text className="ml-4 text-base">Personal information</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center py-4 border-b border-gray-100"
            onPress={() => navigation.navigate('PaymentOptions')}
          >
            <CreditCard width={24} height={24} color="#333" />
            <Text className="ml-4 text-base">Earning & Payments</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <AlertTriangle width={24} height={24} color="#333" />
            <Text className="ml-4 text-base">Trips Safety & Emergency</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <Lock width={24} height={24} color="#333" />
            <Text className="ml-4 text-base">Login & Security</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <Settings width={24} height={24} color="#333" />
            <Text className="ml-4 text-base">Privacy Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <Globe width={24} height={24} color="#333" />
            <Text className="ml-4 text-base">Language</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <MessageSquare width={24} height={24} color="#333" />
            <Text className="ml-4 text-base">Communication Preferences</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <HelpCircle width={24} height={24} color="#333" />
            <Text className="ml-4 text-base">Help center</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <Headphones width={24} height={24} color="#333" />
            <Text className="ml-4 text-base">Contact Support</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            {/* <Headphones width={24} height={24} color="#333" /> */}
            <LogOut width={24} height={24} color="#333" />
            <Text className="ml-4 text-base">Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
