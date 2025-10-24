import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import DiscountImage from '@/assets/images/%.png';
import { TouchableOpacity } from 'react-native';
import BottomNav from '@/components/BottomNav';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/authStore'; // ✅ Zustand store
import { getCurrentUser } from '@/services/authService';

const HomeScreen = () => {
  const router = useRouter();
  const {
    user,
    authenticated,
    token,
    setUser,
    setAuthenticated,
    setAuthLoading,
  } = useAuthStore();
  console.log('This is user:', user);

  //   const [loading, setLoading] = useState(true);

  //   useEffect(() => {
  //     const fetchUserData = async () => {
  //       if (!token) {
  //         setLoading(false);
  //         return;
  //       }

  //       try {
  //         setAuthLoading(true);
  //         const userData = await getCurrentUser();
  //         setUser(userData);
  //         setAuthenticated(true);
  //       } catch (error) {
  //         console.error('Error fetching user data:', error);
  //         setAuthenticated(false);
  //       } finally {
  //         console.log('User data fetched successfully:', user);
  //         setAuthLoading(false);
  //         setLoading(false);
  //       }
  //     };

  //     fetchUserData();
  //   }, [token]);

  const handleRouting = () => {
    router.push('/request-driver');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="flex-row justify-between items-center px-5 py-4">
          <View>
            <Text className="text-2xl font-campton-regular">
              Welcome {user?.firstName}
            </Text>
            <Text className="text-sm text-gray-500 font-campton-regular">
              Enjoy seamless driving experience
            </Text>
          </View>
          <TouchableOpacity className="p-2">
            <Ionicons name="notifications-outline" size={24} color="black" />
          </TouchableOpacity>
        </View>

        {/* Location Input */}
        <View className="flex-row items-center mx-5 my-2 p-3 border border-gray-300 rounded-lg">
          <Ionicons
            name="location-outline"
            size={20}
            color="gray"
            className="mr-2"
          />
          <TextInput
            style={styles.locationInput}
            placeholder="Enter your location"
            placeholderTextColor="gray"
            className="font-campton-regular"
          />
        </View>

        {/* Promo Banner */}
        <View className="bg-primary mx-5 my-4 p-5 rounded-xl">
          <View className="w-3/4">
            <Text className="text-white text-2xl font-campton-semi-bold">
              Enjoy up to 50%
            </Text>
            <Text className="text-white text-2xl font-campton-semi-bold mb-4">
              on your first Booking
            </Text>
          </View>
          <View className="absolute right-5 top-5 w-40 h-20 items-center justify-center">
            <Image source={DiscountImage} className="w-1/2 h-full" />
          </View>
          <Text className="text-white text-sm mt-2 font-campton-regular">
            Terms & Conditions applied
          </Text>
        </View>

        {/* Quick Services */}
        <View className="px-5 mt-2">
          <Text className="text-xl mb-3 font-campton-medium">
            Quick Services
          </Text>
          <View className="flex-row flex-wrap justify-between">
            {[
              {
                name: 'Personal\nDriver',
                color: 'bg-blue-100',
                icon: 'car-outline',
              },
              {
                name: 'Office\nDrivers',
                color: 'bg-yellow-100',
                icon: 'business-outline',
              },
              {
                name: 'Personal\nDriver',
                color: 'bg-orange-100',
                icon: 'car-sport-outline',
              },
              {
                name: 'School runs\nDriver',
                color: 'bg-green-100',
                icon: 'school-outline',
              },
            ].map((service, index) => (
              <Pressable
                onPress={handleRouting}
                className={`w-[48%] h-24 p-4 mb-3 ${service.color} rounded-xl flex justify-center`}
                key={index}
              >
                <View className={`flex-row items-center justify-between`}>
                  <Ionicons name={service.icon} size={32} color="black" />
                  <Text className="text-base text-center font-campton-regular">
                    {service.name}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Upcoming Trips */}
        <View className="px-5 mt-4 mb-20">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-xl font-campton-medium">Upcoming Trips</Text>
            <TouchableOpacity>
              <Text className="text-sm text-gray-500">See all</Text>
            </TouchableOpacity>
          </View>

          {[1, 2].map((_, index) => (
            <View
              key={index}
              className="border border-gray-200 rounded-xl p-4 mb-3"
            >
              <Text className="text-lg font-campton-semi-bold mb-2">
                25 January 2025
              </Text>
              <View className="flex-row justify-between">
                <View className="w-1/2">
                  <Text className="text-sm text-gray-500 mb-1 font-campton-regular">
                    Driver
                  </Text>
                  <View className="flex-row items-center">
                    <View className="w-8 h-8 bg-orange-500 rounded-full items-center justify-center mr-2">
                      <Text className="text-white font-campton-semi-bold">
                        I
                      </Text>
                    </View>
                    <Text className="text-base font-campton-medium">
                      Ibrahim Yusuf
                    </Text>
                  </View>
                </View>
                <View className="w-1/2">
                  <Text className="text-sm text-gray-500 mb-1">
                    Clock in & Out
                  </Text>
                  <Text className="text-base font-campton-medium">
                    09:00 AM — 05:00 PM
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  locationInput: {
    flex: 1,
    height: '100%',
    fontSize: 15,
  },
});

export default HomeScreen;
