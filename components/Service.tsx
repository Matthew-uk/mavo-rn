import { View, Text } from 'react-native';
import React from 'react';

interface ServiceProps {
  description: string;
  image: any;
  bg_color: string;
}
const Service: React.FC<ServiceProps> = ({ description, image, bg_color }) => {
  return (
    <View>
      <Text>Service</Text>
    </View>
  );
};

export default Service;
