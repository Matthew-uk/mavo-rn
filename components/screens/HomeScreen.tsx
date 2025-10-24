import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
} from 'react-native';
import {
  Clock,
  CheckCircle,
  CreditCard,
  Star,
  User,
} from 'react-native-feather';

export default function HomeScreen({ navigation }: { navigation: any }) {
  // Sample booking data
  const bookings = Array(2).fill({
    date: '25 January 2025',
    totalHours: '08:00:00 hrs',
    clockInOut: '09:00 AM — 05:00 PM',
  });

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        {/* Profile Card */}
        <TouchableOpacity
          className="mx-4 mt-6 items-center"
          onPress={() => navigation.navigate('Profile')}
        >
          <Image
            source={{
              uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bookings-5-sYx7nEZEVmTNCpm6x2pecCi2sQbboz.png',
            }}
            className="w-20 h-20 rounded-full bg-yellow-300"
          />
          <Text className="text-xl font-semibold mt-2">Ibrahim Yusuf</Text>
          <View className="flex-row items-center mt-1">
            <Text className="text-yellow-500">★</Text>
            <Text className="text-sm ml-1">4.1</Text>
            <Text className="text-sm ml-2 text-gray-700">₦74,500/Month</Text>
          </View>
          <View className="flex-row items-center mt-1">
            <Clock width={14} height={14} color="#333" />
            <Text className="text-sm ml-1">Lagos NG</Text>
          </View>

          <View className="flex-row mt-4">
            <TouchableOpacity
              className="bg-gray-200 w-10 h-10 rounded-full items-center justify-center mr-4"
              onPress={() => navigation.navigate('Chat')}
            >
              <Text>💬</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-gray-200 w-10 h-10 rounded-full items-center justify-center">
              <Text>📞</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>

        {/* Banner */}
        <View className="bg-green-50 mx-4 my-6 p-4 rounded-lg">
          <View className="flex-row">
            <View className="bg-green-800 w-10 h-10 rounded-full items-center justify-center">
              <CheckCircle width={20} height={20} color="white" />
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

        {/* Recent Bookings */}
        <View className="mx-4 mb-6">
          <Text className="text-xl font-bold mb-4">Recent Bookings</Text>

          {bookings.map((booking, index) => (
            <TouchableOpacity
              key={index}
              className="border-b border-gray-100 mb-4"
              onPress={() => navigation.navigate('BookingDetails')}
            >
              <Text className="font-semibold text-base mb-2">
                {booking.date}
              </Text>
              <View className="bg-gray-50 rounded-lg p-4">
                <View className="flex-row justify-between">
                  <View>
                    <Text className="text-gray-500 text-sm">Total Hours</Text>
                    <Text className="font-semibold">{booking.totalHours}</Text>
                  </View>
                  <View>
                    <Text className="text-gray-500 text-sm">
                      Clock in & Out
                    </Text>
                    <Text className="font-semibold">{booking.clockInOut}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            className="bg-blue-600 rounded-lg py-4 mt-4"
            onPress={() => navigation.navigate('Bookings')}
          >
            <Text className="text-center font-semibold text-white">
              View All Bookings
            </Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View className="mx-4 mb-8">
          <Text className="text-xl font-bold mb-4">Quick Actions</Text>

          <View className="flex-row flex-wrap justify-between">
            <TouchableOpacity
              className="w-[48%] bg-gray-50 rounded-lg p-4 mb-4"
              onPress={() => navigation.navigate('Schedules')}
            >
              <View className="bg-green-100 w-10 h-10 rounded-full items-center justify-center mb-2">
                <Clock width={20} height={20} color="#004D40" />
              </View>
              <Text className="font-semibold">View Schedule</Text>
              <Text className="text-gray-500 text-sm mt-1">
                Check your upcoming shifts
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="w-[48%] bg-gray-50 rounded-lg p-4 mb-4"
              onPress={() => navigation.navigate('PaymentOptions')}
            >
              <View className="bg-blue-100 w-10 h-10 rounded-full items-center justify-center mb-2">
                <CreditCard width={20} height={20} color="#0D47A1" />
              </View>
              <Text className="font-semibold">Payment Options</Text>
              <Text className="text-gray-500 text-sm mt-1">
                Manage your payments
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="w-[48%] bg-gray-50 rounded-lg p-4"
              onPress={() => navigation.navigate('SelectPlan')}
            >
              <View className="bg-purple-100 w-10 h-10 rounded-full items-center justify-center mb-2">
                <Star width={20} height={20} color="#4A148C" />
              </View>
              <Text className="font-semibold">Upgrade Plan</Text>
              <Text className="text-gray-500 text-sm mt-1">
                Get more features
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="w-[48%] bg-gray-50 rounded-lg p-4"
              onPress={() => navigation.navigate('PersonalInfo')}
            >
              <View className="bg-orange-100 w-10 h-10 rounded-full items-center justify-center mb-2">
                <User width={20} height={20} color="#E65100" />
              </View>
              <Text className="font-semibold">Profile</Text>
              <Text className="text-gray-500 text-sm mt-1">
                Update your information
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
