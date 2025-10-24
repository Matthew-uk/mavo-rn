import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
} from 'react-native';
import AvatarImg from '@/assets/images/avatar.png';
import BottomNav from '@/components/BottomNav';

export default function MessagesListScreen() {
  const router = useRouter();
  const conversations = [
    {
      id: 1,
      name: 'George Alan',
      avatar: AvatarImg,
      lastMessage: 'Lorem ipsum dolor sit amet consectetur.',
      time: '4:30 PM',
      online: true,
    },
    {
      id: 2,
      name: 'George Alan',
      avatar: AvatarImg,
      lastMessage: 'Lorem ipsum dolor sit amet consectetur.',
      time: '4:30 PM',
      online: true,
    },
    {
      id: 3,
      name: 'George Alan',
      avatar: AvatarImg,
      lastMessage: 'Lorem ipsum dolor sit amet consectetur.',
      time: '4:30 PM',
      online: true,
    },
    {
      id: 4,
      name: 'George Alan',
      avatar: AvatarImg,
      lastMessage: 'Lorem ipsum dolor sit amet consectetur.',
      time: '4:30 PM',
      online: false,
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="p-4">
        <Text className="font-campton-semi-bold text-3xl font-bold">
          Messages
        </Text>
      </View>

      <ScrollView className="flex-1">
        {conversations.map((conversation) => (
          <TouchableOpacity
            key={conversation.id}
            className="flex-row items-center p-4 border-b border-gray-100"
            onPress={() => router.navigate('/chat-details')}
          >
            <View className="relative">
              <Image source={AvatarImg} className="w-12 h-12 rounded-full" />
              {conversation.online && (
                <View className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
              )}
            </View>

            <View className="flex-1 ml-3">
              <View className="flex-row justify-between">
                <Text className="font-campton-medium font-semibold text-lg">
                  {conversation.name}
                </Text>
                <Text className="font-campton-regular text-gray-500">
                  {conversation.time}
                </Text>
              </View>
              <Text
                className="font-campton-regular text-gray-500"
                numberOfLines={1}
              >
                {conversation.lastMessage}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <BottomNav />
    </SafeAreaView>
  );
}
