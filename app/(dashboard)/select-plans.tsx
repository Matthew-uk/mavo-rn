'use client';

import { router } from 'expo-router';
import { useState, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Dimensions,
} from 'react-native';
import {
  CreditCard,
  ChevronRight,
  Award,
  ChevronLeft,
} from 'react-native-feather';
import Maps from '@/assets/images/map-1.png';

export default function SelectPlanScreen({ navigation }: { navigation: any }) {
  const [selectedPlan, setSelectedPlan] = useState('basic');
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');

  // Get screen height for positioning
  const screenHeight = Dimensions.get('window').height;

  // Base monthly prices
  const basePrices = {
    basic: 150500,
    premium: 250500,
  };

  // Calculate prices based on selected period
  const prices = useMemo(() => {
    const multiplier =
      selectedPeriod === 'monthly'
        ? 1
        : selectedPeriod === 'biannually'
        ? 6
        : 12; // annually

    return {
      basic: basePrices.basic * multiplier,
      premium: basePrices.premium * multiplier,
    };
  }, [selectedPeriod]);

  // Format price with commas
  const formatPrice = (price: any) => {
    return '₦' + price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Get display text for period
  const getPeriodText = () => {
    switch (selectedPeriod) {
      case 'monthly':
        return '/Mo';
      case 'biannually':
        return '/6 Months';
      case 'annually':
        return '/Year';
      default:
        return '/Mo';
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center p-4 fixed top-0 z-10">
        <TouchableOpacity
          className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
          onPress={() => router.back()}
        >
          <ChevronLeft width={20} height={20} color="#000" />
        </TouchableOpacity>
      </View>
      {/* Map takes up most of the screen */}
      <View className="flex-1">
        <Image
          source={Maps}
          className="w-full h-full absolute"
          resizeMode="cover"
        />
      </View>

      {/* Content positioned at the bottom */}
      <View className="bg-white rounded-t-3xl pt-6 px-4 pb-6">
        {/* Period Selection */}
        <View className="flex-row justify-center mb-6">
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
        <Text className="font-campton-regular text-2xl font-bold mb-4">
          Select Plan
        </Text>

        {/* Basic Plan */}
        <TouchableOpacity
          className={`border rounded-lg p-4 mb-4 flex-row justify-between items-center ${
            selectedPlan === 'basic'
              ? 'border-green-900 bg-gray-50'
              : 'border-gray-200'
          }`}
          onPress={() => setSelectedPlan('basic')}
        >
          <View className="flex-row items-center">
            <View className="bg-gray-200 p-2 rounded-lg mr-3">
              <CreditCard width={24} height={24} color="#333" />
            </View>
            <View>
              <Text className="font-campton-regular font-semibold text-lg">
                Basic
              </Text>
              <Text className="font-campton-regular text-gray-500">
                {selectedPeriod === 'monthly'
                  ? '30 days'
                  : selectedPeriod === 'biannually'
                  ? '180 days'
                  : '365 days'}
              </Text>
            </View>
          </View>
          <Text className="font-campton-regular font-semibold">
            {formatPrice(prices.basic)}
            {getPeriodText()}
          </Text>
        </TouchableOpacity>

        {/* Premium Plan with gold styling */}
        <TouchableOpacity
          className={`rounded-lg p-4 mb-4 flex-row justify-between items-center ${
            selectedPlan === 'premium'
              ? 'border-2 border-yellow-600 bg-gradient-to-r from-yellow-100 to-yellow-300'
              : 'border border-gray-200 bg-gradient-to-r from-yellow-50 to-yellow-100'
          }`}
          onPress={() => setSelectedPlan('premium')}
        >
          <View className="flex-row items-center">
            <View className="bg-yellow-600 p-2 rounded-lg mr-3">
              <Award width={24} height={24} color="#FFF" />
            </View>
            <View>
              <View className="flex-row items-center">
                <Text className="font-campton-regular font-bold text-lg text-yellow-800">
                  Premium
                </Text>
                {selectedPlan === 'premium' && (
                  <View className="bg-yellow-600 rounded-full px-2 py-0.5 ml-2">
                    <Text className="font-campton-regular text-white text-xs font-bold">
                      BEST VALUE
                    </Text>
                  </View>
                )}
              </View>
              <Text className="font-campton-regular text-yellow-800">
                {selectedPeriod === 'monthly'
                  ? '30 days'
                  : selectedPeriod === 'biannually'
                  ? '180 days'
                  : '365 days'}
              </Text>
              <Text className="font-campton-regular text-yellow-800 text-xs mt-1">
                ✓ Priority Support
              </Text>
              <Text className="font-campton-regular text-yellow-800 text-xs">
                ✓ Premium Features
              </Text>
            </View>
          </View>
          <Text className="font-campton-regular font-bold text-yellow-800">
            {formatPrice(prices.premium)}
            {getPeriodText()}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row justify-between items-center py-4 mt-2 border-t border-b border-gray-100">
          <View className="flex-row items-center">
            <CreditCard width={20} height={20} color="#333" />
            <Text className="font-campton-regular ml-4">Bank transfer</Text>
          </View>
          <ChevronRight width={20} height={20} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity
          className={`rounded-lg py-4 mt-6 ${
            selectedPlan === 'premium' ? 'bg-yellow-600' : 'bg-green-900'
          }`}
          onPress={() => router.push('/payment-option')}
        >
          <Text className="font-campton-regular text-center text-white font-semibold">
            Select {selectedPlan}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
