'use client';

import BottomNav from '@/components/BottomNav';
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Bell } from 'react-native-feather';
import ClockIn from '@/assets/images/clock-in-2.png';
import { AntDesign, Ionicons } from '@expo/vector-icons';

export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  const [days, setDays] = useState([]);
  const [currentMonth, setCurrentMonth] = useState('');
  const [currentYear, setCurrentYear] = useState('');

  // Generate calendar data based on current date
  useEffect(() => {
    const date = new Date(currentDate);

    // Set month and year
    setCurrentMonth(date.toLocaleString('default', { month: 'long' }));
    setCurrentYear(date.getFullYear().toString());

    // Get the current date
    const today = date.getDate();
    setSelectedDate(today);

    // Generate 7 days starting from 3 days before today
    const daysArray = [];
    for (let i = -3; i <= 3; i++) {
      const dayDate = new Date(date);
      dayDate.setDate(date.getDate() + i);

      daysArray.push({
        day: dayDate
          .toLocaleString('default', { weekday: 'short' })
          .slice(0, 3),
        date: dayDate.getDate(),
        fullDate: dayDate,
        isCurrentMonth: dayDate.getMonth() === date.getMonth(),
      });
    }

    setDays(daysArray);
  }, [currentDate]);

  // Navigate to previous week
  const goToPreviousWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  // Navigate to next week
  const goToNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  return (
    <SafeAreaView className="font-campton-regular flex-1 bg-gray-100">
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View className="font-campton-regular flex-row justify-between items-center px-4 py-3">
        <View className="font-campton-regular flex-row items-center">
          <Image
            source={{
              uri: 'https://v0.dev/placeholder.svg?height=40&width=40',
            }}
            className="font-campton-regular w-10 h-10 rounded-full bg-yellow-400"
          />
          <Text className="font-campton-regular ml-2 text-lg font-semibold">
            Angry Joe{' '}
            <Text className="font-campton-regular text-green-600">●</Text>
          </Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <ScrollView className="font-campton-regular flex-1">
        {/* Banner */}
        <View className="font-campton-regular mx-4 my-2 bg-green-800 rounded-lg p-4">
          <View className="font-campton-regular flex-row justify-between">
            <View className="font-campton-regular w-3/4">
              <Text className="font-campton-regular text-white text-lg font-bold">
                Let's Clock you in and
              </Text>
              <Text className="font-campton-regular text-white text-lg font-bold">
                get the day started
              </Text>
            </View>
            <View className="font-campton-regular w-1/4 items-end">
              <View className="font-campton-regular relative">
                <Image
                  source={ClockIn}
                  className="font-campton-regular w-36 h-36"
                />
              </View>
            </View>
          </View>
          <Text className="font-campton-regular text-white text-xs mt-2">
            Don't miss your day
          </Text>
        </View>

        {/* Calendar */}
        <View className="font-campton-regular mx-4 my-2 bg-white rounded-lg p-4">
          <View className="font-campton-regular flex-row justify-between items-center mb-4">
            <TouchableOpacity onPress={goToPreviousWeek}>
              <AntDesign name="left" size={20} color="black" />
            </TouchableOpacity>
            <Text className="font-campton-regular text-lg font-semibold">
              {currentMonth} {currentYear}
            </Text>
            <TouchableOpacity onPress={goToNextWeek}>
              {/* <Text className="font-campton-regular text-gray-500">{'>'}</Text> */}
              <AntDesign name="right" size={20} color="black" />
            </TouchableOpacity>
          </View>

          <View className="font-campton-regular flex-row justify-between">
            {days.map((item, index) => (
              <TouchableOpacity
                key={index}
                className={`font-campton-semi-bold items-center ${
                  selectedDate === item.date && item.isCurrentMonth
                    ? 'bg-green-800 rounded-lg'
                    : ''
                }`}
                onPress={() => {
                  setSelectedDate(item.date);
                  setCurrentDate(item.fullDate);
                }}
              >
                <Text
                  className={`text-xs ${
                    selectedDate === item.date && item.isCurrentMonth
                      ? 'text-white'
                      : item.isCurrentMonth
                      ? 'text-gray-500'
                      : 'text-gray-300'
                  }`}
                >
                  {item.day}
                </Text>
                <Text
                  className={`text-base font-semibold py-2 px-3 ${
                    selectedDate === item.date && item.isCurrentMonth
                      ? 'text-white'
                      : item.isCurrentMonth
                      ? 'text-black'
                      : 'text-gray-300'
                  }`}
                >
                  {item.date}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Time Tracking */}
          <View className="font-campton-regular mt-6">
            <Text className="font-campton-regular font-semibold mb-1">
              Total Booked Period
            </Text>
            <Text className="font-campton-regular text-sm text-gray-500 mb-4">
              Paid Period 1{' '}
              {new Date().toLocaleString('default', { month: 'short' })}{' '}
              {new Date().getFullYear()} -{' '}
              {new Date(
                new Date().getFullYear(),
                new Date().getMonth() + 1,
                0,
              ).getDate()}{' '}
              {new Date().toLocaleString('default', { month: 'short' })}{' '}
              {new Date().getFullYear()}
            </Text>

            <View className="font-campton-regular flex-row justify-between">
              <View className="font-campton-regular w-[48%] bg-gray-100 rounded-lg p-3">
                <Text className="font-campton-regular text-gray-500 text-sm mb-1">
                  Today
                </Text>
                <Text className="font-campton-regular text-xl font-semibold">
                  00:00 Hrs
                </Text>
              </View>
              <View className="font-campton-regular w-[48%] bg-gray-100 rounded-lg p-3">
                <Text className="font-campton-regular text-gray-500 text-sm mb-1">
                  This Pay Period
                </Text>
                <Text className="font-campton-regular text-xl font-semibold">
                  32:00 Hrs
                </Text>
              </View>
            </View>
          </View>

          {/* Clock In Button */}
          <TouchableOpacity className="font-campton-regular bg-green-800 rounded-lg py-4 mt-6">
            <Text className="font-campton-regular text-white text-center font-semibold">
              Clock In
            </Text>
          </TouchableOpacity>
        </View>

        {/* Recent Bookings */}
        <View className="font-campton-regular mx-4 my-2">
          <Text className="font-campton-regular font-semibold text-lg mb-2">
            Recent Bookings
          </Text>

          <View className="font-campton-regular bg-white rounded-lg p-4 mb-3">
            <Text className="font-campton-regular font-semibold mb-2">
              {new Date(new Date().setDate(new Date().getDate() - 1)).getDate()}{' '}
              {new Date(
                new Date().setDate(new Date().getDate() - 1),
              ).toLocaleString('default', { month: 'long' })}{' '}
              {new Date().getFullYear()}
            </Text>
            <View className="font-campton-regular flex-row justify-between">
              <View>
                <Text className="font-campton-regular text-gray-500 text-sm">
                  Total Hours
                </Text>
                <Text className="font-campton-regular font-semibold">
                  08:00:00 hrs
                </Text>
              </View>
              <View>
                <Text className="font-campton-regular text-gray-500 text-sm">
                  Clock in & Out
                </Text>
                <Text className="font-campton-regular font-semibold">
                  09:00 AM — 05:00 PM
                </Text>
              </View>
            </View>
          </View>

          <View className="font-campton-regular bg-white rounded-lg p-4">
            <Text className="font-campton-regular font-semibold mb-2">
              {new Date(new Date().setDate(new Date().getDate() - 2)).getDate()}{' '}
              {new Date(
                new Date().setDate(new Date().getDate() - 2),
              ).toLocaleString('default', { month: 'long' })}{' '}
              {new Date().getFullYear()}
            </Text>
            {/* Content for previous day would go here */}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav />
    </SafeAreaView>
  );
}
