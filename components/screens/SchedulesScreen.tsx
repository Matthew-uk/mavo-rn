import { View, Text, SafeAreaView, ScrollView, Image } from 'react-native';

export default function SchedulesScreen({ navigation }: { navigation: any }) {
  // Sample schedule data
  const schedules = Array(5).fill({
    date: '25 January 2025',
    driver: 'Ibrahim Yusuf',
    clockInOut: '09:00 AM — 05:00 PM',
  });

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="p-4">
        <Text className="text-2xl font-bold">Schedules</Text>
        <Text className="text-lg mt-2">January 2025</Text>
      </View>

      <ScrollView className="flex-1">
        {schedules.map((schedule, index) => (
          <View key={index} className="border-b border-gray-100 mx-4 mb-4">
            <Text className="font-semibold text-base mb-2">
              {schedule.date}
            </Text>
            <View className="bg-gray-50 rounded-lg p-4">
              <View className="flex-row justify-between">
                <View>
                  <Text className="text-gray-500 text-sm">Driver</Text>
                  <View className="flex-row items-center mt-1">
                    <Image
                      source={{
                        uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bookings-uV2tWxSKEziMdc2mllwVZRjo5pcYw8.png',
                      }}
                      className="w-6 h-6 rounded-full bg-yellow-300 mr-2"
                    />
                    <Text className="font-semibold">{schedule.driver}</Text>
                  </View>
                </View>
                <View>
                  <Text className="text-gray-500 text-sm">Clock in & Out</Text>
                  <Text className="font-semibold">{schedule.clockInOut}</Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
