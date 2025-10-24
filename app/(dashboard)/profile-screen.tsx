import BottomNav from '@/components/BottomNav';
// import { useAuth } from '@/context/AuthContext';
import { useAuthStore } from '@/store/authStore';
import { router } from 'expo-router';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useEffect, useState } from 'react';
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
  Power,
} from 'react-native-feather';

export default function ProfileScreen() {
  const { logout, user } = useAuthStore();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    // setTimeout(() => {
    //   router.replace('/(auth)');
    // }, 100);
  };
  useEffect(() => {
    if (loggingOut && !user) {
      console.log('User logged out');
      // Redirect to the login screen or any other screen
      // after logging out
      router.replace('/(auth)');
    }
  }, [user, loggingOut]);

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
          <Text className="font-campton-medium text-xl font-semibold mt-2">
            {`${user?.firstName ?? ''} ${user?.lastName ?? ''}`}
          </Text>
          <View className="flex-row items-center mt-1">
            <Star width={16} height={16} fill="#FFD700" stroke="#FFD700" />
            <Text className="font-campton-regular text-sm ml-1">
              4.1 Ratings
            </Text>
          </View>
          <View className="bg-green-100 rounded-full px-4 py-1 mt-2">
            <Text className="font-campton-regular text-green-600 text-sm">
              Verified
            </Text>
          </View>
        </View>

        {/* Account Update Banner */}
        <View className="bg-blue-50 mx-4 my-4 p-4 rounded-lg">
          <View className="flex-row">
            <View className="bg-green-800 w-10 h-10 rounded-full items-center justify-center">
              <Shield width={20} height={20} color="white" />
            </View>
            <View className="ml-3">
              <Text className="font-campton-regular font-semibold">
                Let's Update your account
              </Text>
              <Text className="font-campton-regular text-gray-500 text-sm">
                Improve your account experience
              </Text>
              <Text className="font-campton-regular font-semibold text-sm mt-1">
                4 New Suggestions
              </Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View className="px-4">
          <TouchableOpacity
            className="flex-row items-center py-4 border-b border-gray-100"
            onPress={() => router.push('/(dashboard)/personal-info')}
          >
            <User width={24} height={24} color="#333" />
            <Text className="font-campton-regular ml-4 text-base">
              Personal information
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center py-4 border-b border-gray-100"
            onPress={() => router.push('/(dashboard)/payment-option')}
          >
            <CreditCard width={24} height={24} color="#333" />
            <Text className="font-campton-regular ml-4 text-base">
              Earning & Payments
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center py-4 border-b border-gray-100"
            onPress={() => router.push('/(dashboard)/promotion')}
          >
            <AlertTriangle width={24} height={24} color="#333" />
            <Text className="font-campton-regular ml-4 text-base">
              Trips Safety & Emergency
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center py-4 border-b border-gray-100"
            onPress={() => router.push('/(dashboard)/login-security')}
          >
            <Lock width={24} height={24} color="#333" />
            <Text className="font-campton-regular ml-4 text-base">
              Login & Security
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center py-4 border-b border-gray-100"
            onPress={() => router.push('/(dashboard)/promotion')}
          >
            <Settings width={24} height={24} color="#333" />
            <Text className="font-campton-regular ml-4 text-base">
              Privacy Settings
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <Globe width={24} height={24} color="#333" />
            <Text className="font-campton-regular ml-4 text-base">
              Language
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center py-4 border-b border-gray-100"
            onPress={() => router.push('/(dashboard)/communication-preference')}
          >
            <MessageSquare width={24} height={24} color="#333" />
            <Text className="font-campton-regular ml-4 text-base">
              Communication Preferences
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <HelpCircle width={24} height={24} color="#333" />
            <Text className="font-campton-regular ml-4 text-base">
              Help center
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center py-4 border-b border-gray-100"
            onPress={() => router.push('/(dashboard)/passkey-setup')}
          >
            <Headphones width={24} height={24} color="#333" />
            <Text className="font-campton-regular ml-4 text-base">
              Contact Support
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center justify-center py-4 border-b border-gray-100"
            onPress={handleLogout}
          >
            <Power width={24} height={24} color={'#ff0000'} />
            <Text className="ml-4 text-lg font-campton-regular text-red-500">
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <BottomNav />
    </SafeAreaView>
  );
}
