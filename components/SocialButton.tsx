import { View, Text, Pressable, Image } from 'react-native';
import React from 'react';

interface SocialButtonProps {
  imageUrl: any; // Use `any` to support both types
  text: string;
  type?: string;
  onPress?: () => void;
}

const SocialButton: React.FC<SocialButtonProps> = ({
  imageUrl,
  text,
  type,
  onPress,
}) => {
  const isRemoteImage = typeof imageUrl === 'string';

  return (
    <Pressable
      className="flex flex-row justify-center items-center border border-primary h-14 gap-4"
      onPress={() => console.log(type)}
    >
      <Image
        source={isRemoteImage ? { uri: imageUrl } : imageUrl} // Handle both cases
      />
      <Text className="text-xl font-campton-regular text-center">{text}</Text>
    </Pressable>
  );
};

export default SocialButton;
