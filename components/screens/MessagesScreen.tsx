import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  TextInput,
} from 'react-native';
import { Search } from 'react-native-feather';

export default function MessagesScreen({ navigation }: { navigation: any }) {
  // Sample conversations
  const conversations = [
    {
      id: 1,
      name: 'Ibrahim Yusuf',
      avatar:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Home-5-DhPdTUfowWlp9Af3eHmw1rG4mO1uEW.png',
      lastMessage: 'Hi, Jimmy! Any update today?',
      time: '13:00',
      unread: 2,
      online: true,
    },
    {
      id: 2,
      name: 'Sanisu Ahmed',
      avatar:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Home-5-DhPdTUfowWlp9Af3eHmw1rG4mO1uEW.png',
      lastMessage: 'The booking has been confirmed',
      time: '12:45',
      unread: 0,
      online: false,
    },
    {
      id: 3,
      name: 'Mohammed Ali',
      avatar:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Home-5-DhPdTUfowWlp9Af3eHmw1rG4mO1uEW.png',
      lastMessage: "I'll be there in 5 minutes",
      time: 'Yesterday',
      unread: 0,
      online: false,
    },
    {
      id: 4,
      name: 'Fatima Hassan',
      avatar:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Home-5-DhPdTUfowWlp9Af3eHmw1rG4mO1uEW.png',
      lastMessage: 'Thank you for your service',
      time: 'Yesterday',
      unread: 0,
      online: true,
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="p-4">
        <Text className="text-2xl font-bold">Messages</Text>

        <View className="flex-row items-center bg-gray-100 rounded-lg px-3 py-2 mt-4">
          <Search width={20} height={20} color="#666" />
          <TextInput
            className="flex-1 ml-2"
            placeholder="Search conversations"
          />
        </View>
      </View>

      <ScrollView className="flex-1">
        {conversations.map((conversation) => (
          <TouchableOpacity
            key={conversation.id}
            className="flex-row items-center p-4 border-b border-gray-100"
            onPress={() => navigation.navigate('Chat')}
          >
            <View className="relative">
              <Image
                source={{ uri: conversation.avatar }}
                className="w-12 h-12 rounded-full bg-yellow-300"
              />
              {conversation.online && (
                <View className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
              )}
            </View>

            <View className="flex-1 ml-3">
              <View className="flex-row justify-between">
                <Text className="font-semibold">{conversation.name}</Text>
                <Text className="text-gray-500 text-xs">
                  {conversation.time}
                </Text>
              </View>
              <View className="flex-row justify-between mt-1">
                <Text className="text-gray-500" numberOfLines={1}>
                  {conversation.lastMessage}
                </Text>
                {conversation.unread > 0 && (
                  <View className="bg-green-500 rounded-full w-5 h-5 items-center justify-center">
                    <Text className="text-white text-xs">
                      {conversation.unread}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
