import { Text, Pressable } from 'react-native';
import React from 'react';
import { Link } from 'expo-router';

interface CustomButtonProps {
  className?: React.ElementRef<'button'>['className'];
  onPress?: () => void;
  text: string;
  disabled?: boolean;
}
const CustomButton: React.FC<CustomButtonProps> = ({
  onPress,
  className,
  text,
  disabled,
}) => {
  return (
    // <Link href="/(auth)" className="w-full" disabled={disabled}>
    <Pressable
      className={`w-full flex items-center justify-center text-center h-16 rounded-md ${className} ${
        disabled ? 'bg-secondary border border-secondary' : 'bg-primary '
      }`}
      onPress={onPress}
      disabled={disabled}
    >
      <Text
        className={`text-[1.2rem] font-campton-medium text-white ${
          disabled && 'text-[#A2A2A2]'
        }`}
      >
        {text}
      </Text>
    </Pressable>
    // </Link>
  );
};

export default CustomButton;
