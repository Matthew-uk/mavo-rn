import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';

interface MenuItem {
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
  link: string;
}

const BottomNav: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();

  const menuItems: MenuItem[] = [
    { name: 'Home', icon: 'home', link: '/(dashboard)/' },
    {
      name: 'Schedule',
      icon: 'calendar-outline',
      link: '/(dashboard)/maps',
    },
    {
      name: 'Messages',
      icon: 'chatbubble-outline',
      link: '/(dashboard)/messages-screen',
    },
    {
      name: 'Profile',
      icon: 'person-outline',
      link: '/(dashboard)/profile-screen',
    },
  ];

  const handleNavigate = (link: string) => {
    router.push(link);
  };

  return (
    <View className="flex-row justify-around items-center bg-white py-2 border-t border-gray-200">
      {menuItems.map((item, index) => {
        // Match the last segment of the pathname with the last segment of the link
        const currentPath =
          pathname.split('/').filter(Boolean).pop() || '(dashboard)';
        const itemPath = item.link.split('/').filter(Boolean).pop();
        const isActive = currentPath === itemPath;

        // Console log the current paths for debugging
        // console.log(
        //   'Current Path:',
        //   currentPath,
        //   '| Item Path:',
        //   itemPath,
        //   '| Active:',
        //   isActive,
        // );

        return (
          <TouchableOpacity
            key={index}
            onPress={() => handleNavigate(item.link)}
            className="items-center"
          >
            <Ionicons
              name={item.icon}
              size={22}
              color={isActive ? '#006A4E' : 'gray'}
            />
            <Text
              className={`font-campton-regular text-sm mt-1 ${
                isActive ? 'text-green-800 font-campton-bold' : 'text-gray-500'
              }`}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomNav;
