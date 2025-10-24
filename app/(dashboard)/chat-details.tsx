'use client';

import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  TextInput,
  Image,
} from 'react-native';
import {
  ChevronLeft,
  Phone,
  Plus,
  Smile,
  Paperclip,
} from 'react-native-feather';

export default function ChatDetailScreen() {
  const router = useRouter();
  const [message, setMessage] = useState('');

  // Sample messages
  const messages = [
    { id: 1, text: 'Hi, Jimmy! Any update today?', time: '13:00', sent: true },
    { id: 2, text: 'Hi, Jimmy! Any update today?', time: '13:00', sent: false },
    {
      id: 3,
      text: 'This message has been deleted.',
      time: '13:00',
      sent: true,
      deleted: true,
    },
    { id: 4, text: 'Hi, Jimmy! Any update today?', time: '13:00', sent: false },
    { id: 5, text: 'Hi, Jimmy! Any update today?', time: '13:00', sent: false },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row justify-between items-center p-4 border-b border-gray-200">
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft width={24} height={24} color="#000" />
          </TouchableOpacity>
          <Text className="ml-2 text-lg font-semibold text-green-800">99</Text>
          <Image
            source={{
              uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Home-7-3OHpKdiDkOBCdU1UruUFllaFZFIjVm.png',
            }}
            className="w-10 h-10 rounded-full bg-yellow-300 ml-4"
          />
          <View className="ml-2">
            <Text className="font-semibold">Ibrahim Yusuf</Text>
            <Text className="text-gray-500">Online</Text>
          </View>
        </View>
        <TouchableOpacity>
          <Phone width={24} height={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView className="flex-1 px-4 pt-4">
        {messages.map((msg) => (
          <View
            key={msg.id}
            className={`mb-4 max-w-[80%] ${
              msg.sent ? 'self-end ml-auto' : 'self-start'
            }`}
          >
            <View
              className={`p-3 rounded-lg ${
                msg.sent
                  ? msg.deleted
                    ? 'bg-green-900'
                    : 'bg-green-900'
                  : 'bg-white'
              }`}
            >
              {msg.deleted ? (
                <View className="flex-row items-center">
                  <View className="w-6 h-6 rounded-full bg-white items-center justify-center mr-2">
                    <Text>⊘</Text>
                  </View>
                  <Text className="text-white">{msg.text}</Text>
                </View>
              ) : (
                <Text className={msg.sent ? 'text-white' : 'text-black'}>
                  {msg.text}
                </Text>
              )}
            </View>
            <View
              className={`flex-row items-center mt-1 ${
                msg.sent ? 'justify-end' : 'justify-start'
              }`}
            >
              <Text className="text-gray-500 text-xs">{msg.time}</Text>
              {msg.sent && <Text className="ml-1 text-green-500">✓✓</Text>}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Message Input */}
      <View className="flex-row items-center p-4 border-t border-gray-200">
        <TouchableOpacity className="mr-2">
          <Plus width={24} height={24} color="#666" />
        </TouchableOpacity>
        <TextInput
          className="flex-1 bg-gray-100 rounded-full px-4 py-2 mr-2"
          placeholder="Type message..."
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity className="mr-2">
          <Smile width={24} height={24} color="#666" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Paperclip width={24} height={24} color="#666" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
