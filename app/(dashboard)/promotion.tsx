'use client';

import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Switch,
} from 'react-native';
import { ChevronLeft } from 'react-native-feather';

export default function PromotionsAndTipsScreen() {
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(true);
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
        <Text className="text-3xl font-bold">Promotions & Tips</Text>

        <View className="flex-row justify-between items-center py-6 border-b border-gray-200">
          <Text className="text-lg">Email</Text>
          <Switch
            trackColor={{ false: '#e5e5ea', true: '#34c759' }}
            thumbColor="#ffffff"
            ios_backgroundColor="#e5e5ea"
            onValueChange={() => setEmailEnabled(!emailEnabled)}
            value={emailEnabled}
          />
        </View>

        <View className="flex-row justify-between items-center py-6 border-b border-gray-200">
          <Text className="text-lg">Push</Text>
          <Switch
            trackColor={{ false: '#e5e5ea', true: '#34c759' }}
            thumbColor="#ffffff"
            ios_backgroundColor="#e5e5ea"
            onValueChange={() => setPushEnabled(!pushEnabled)}
            value={pushEnabled}
          />
        </View>

        <View className="flex-row justify-between items-center py-6 border-b border-gray-200">
          <Text className="text-lg">SMS</Text>
          <Switch
            trackColor={{ false: '#e5e5ea', true: '#34c759' }}
            thumbColor="#ffffff"
            ios_backgroundColor="#e5e5ea"
            onValueChange={() => setSmsEnabled(!smsEnabled)}
            value={smsEnabled}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
