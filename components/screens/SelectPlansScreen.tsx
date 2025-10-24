'use client';

import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
} from 'react-native';
import { CreditCard, ChevronRight } from 'react-native-feather';

export default function SelectPlanScreen({ navigation }: { navigation: any }) {
  const [selectedPlan, setSelectedPlan] = useState('basic');
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        {/* Map */}
        <Image
          source={{
            uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Home-3-7sERtSaUs9YG78iUzNxoBMplHMicbA.png',
          }}
          className="w-full h-64"
          resizeMode="cover"
        />

        {/* Period Selection */}
        <View className="flex-row justify-center mt-4">
          <TouchableOpacity
            className={`px-6 py-2 rounded-full ${
              selectedPeriod === 'monthly' ? 'bg-green-900' : 'bg-gray-100'
            }`}
            onPress={() => setSelectedPeriod('monthly')}
          >
            <Text
              className={
                selectedPeriod === 'monthly' ? 'text-white' : 'text-gray-700'
              }
            >
              Monthly
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`px-6 py-2 rounded-full mx-2 ${
              selectedPeriod === 'biannually' ? 'bg-green-900' : 'bg-gray-100'
            }`}
            onPress={() => setSelectedPeriod('biannually')}
          >
            <Text
              className={
                selectedPeriod === 'biannually' ? 'text-white' : 'text-gray-700'
              }
            >
              Bi-annually
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`px-6 py-2 rounded-full ${
              selectedPeriod === 'annually' ? 'bg-green-900' : 'bg-gray-100'
            }`}
            onPress={() => setSelectedPeriod('annually')}
          >
            <Text
              className={
                selectedPeriod === 'annually' ? 'text-white' : 'text-gray-700'
              }
            >
              Annually
            </Text>
          </TouchableOpacity>
        </View>

        {/* Plan Selection */}
        <View className="p-4">
          <Text className="text-2xl font-bold mt-4 mb-4">Select Plan</Text>

          <TouchableOpacity
            className={`border rounded-lg p-4 mb-4 flex-row justify-between items-center ${
              selectedPlan === 'basic' ? 'border-green-900' : 'border-gray-200'
            }`}
            onPress={() => setSelectedPlan('basic')}
          >
            <View className="flex-row items-center">
              <View className="bg-gray-100 p-2 rounded-lg mr-3">
                <CreditCard width={24} height={24} color="#333" />
              </View>
              <View>
                <Text className="font-semibold text-lg">Basic</Text>
                <Text className="text-gray-500">30 days</Text>
              </View>
            </View>
            <Text className="font-semibold">₦150,500/Mo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`border rounded-lg p-4 mb-4 flex-row justify-between items-center ${
              selectedPlan === 'premium'
                ? 'border-green-900'
                : 'border-gray-200'
            }`}
            onPress={() => setSelectedPlan('premium')}
          >
            <View className="flex-row items-center">
              <View className="bg-gray-100 p-2 rounded-lg mr-3">
                <CreditCard width={24} height={24} color="#333" />
              </View>
              <View>
                <Text className="font-semibold text-lg">Premium</Text>
                <Text className="text-gray-500">30 days</Text>
              </View>
            </View>
            <Text className="font-semibold">₦250,500/Mo</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row justify-between items-center py-4 mt-4 border-t border-b border-gray-100">
            <View className="flex-row items-center">
              <CreditCard width={20} height={20} color="#333" />
              <Text className="ml-4">Bank transfer</Text>
            </View>
            <ChevronRight width={20} height={20} color="#333" />
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-green-900 rounded-lg py-4 mt-8"
            onPress={() => navigation.goBack()}
          >
            <Text className="text-center text-white font-semibold">
              Select basic
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
