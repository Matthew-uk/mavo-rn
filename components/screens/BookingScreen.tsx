import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';

export default function BookingsScreen({ navigation }: { navigation: any }) {
  // Sample booking data
  const bookings = Array(5).fill({
    date: '25 January 2025',
    totalHours: '08:00:00 hrs',
    clockInOut: '09:00 AM — 05:00 PM',
  });

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="p-4">
        <Text className="text-2xl font-bold">Bookings</Text>
        <Text className="text-lg mt-2">January 2025</Text>
      </View>

      <ScrollView className="flex-1">
        {bookings.map((booking, index) => (
          <TouchableOpacity
            key={index}
            className="border-b border-gray-100 mx-4 mb-4"
            onPress={() => navigation.navigate('BookingDetails')}
          >
            <Text className="font-semibold text-base mb-2">{booking.date}</Text>
            <View className="bg-gray-50 rounded-lg p-4">
              <View className="flex-row justify-between">
                <View>
                  <Text className="text-gray-500 text-sm">Total Hours</Text>
                  <Text className="font-semibold">{booking.totalHours}</Text>
                </View>
                <View>
                  <Text className="text-gray-500 text-sm">Clock in & Out</Text>
                  <Text className="font-semibold">{booking.clockInOut}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
