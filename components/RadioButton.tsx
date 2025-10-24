// RadioButton.tsx
import { FontAwesome5 } from '@expo/vector-icons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
// import { styled } from 'nativewind';

interface Option {
  label: string;
  value: string;
  icon: JSX.Element;
}

// Update the RadioButtonProps interface to use the Option type
interface RadioButtonProps {
  options: Option[];
  selectedOption: string | null;
  onSelect: (value: string) => void;
}

// const StyledPressable = styled(Pressable);
// const StyledView = styled(View);
// const StyledText = styled(Text);

const RadioButton: React.FC<RadioButtonProps> = ({
  options,
  selectedOption,
  onSelect,
}) => {
  return (
    <View className="flex flex-col">
      {options.map((option) => (
        <Pressable
          key={option.value}
          className={`flex flex-row justify-between items-center mb-2 rounded-md p-2 ${
            selectedOption === option.value
              ? 'border border-primary'
              : 'border border-gray-300'
          }`}
          onPress={() => onSelect(option.value)}
        >
          <View className="flex flex-col items-start gap-3">
            <Text>{option.icon}</Text>
            {/* Wrap icon inside a View */}
            <Text className="text-lg font-campton-medium">{option.label}</Text>
          </View>

          {/* Radio button */}
          <View className="h-6 w-6 rounded-full border-2 border-gray-700 flex items-center justify-center">
            {selectedOption === option.value && (
              <View className="h-3 w-3 rounded-full bg-primary"></View>
            )}
          </View>
        </Pressable>
      ))}
    </View>
  );
};

export default RadioButton;
