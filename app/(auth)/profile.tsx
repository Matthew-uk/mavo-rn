import React from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Back from '@/components/Back';
import { FontAwesome5 } from '@expo/vector-icons';
import ProfileImg from '@/assets/images/profile.png';
import CustomButton from '@/components/Button';
import { useRouter } from 'expo-router';

const Profile = () => {
  const router = useRouter();

  return (
    <SafeAreaView className="flex flex-col h-screen justify-between px-6 pt-3">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView className="flex-1">
            <View className="flex flex-row justify-start items-center text-center">
              <Back />
              <Text className="text-center w-full text-2xl font-campton-semi-bold">
                Complete your Personal Info
              </Text>
            </View>
            <View className="h-[80vh]">
              <View className="flex justify-center items-center my-10">
                <Image source={ProfileImg} />
              </View>
              <View className="flex gap-4">
                {/* First Name */}
                <View>
                  <Text className="font-campton-regular text-gray-500">
                    First Name:
                  </Text>
                  <TextInput
                    spellCheck={false}
                    placeholder="Enter your First Name"
                    placeholderTextColor="#aaa"
                    style={styles.input}
                  />
                </View>
                {/* Last Name */}
                <View>
                  <Text className="font-campton-regular text-gray-500">
                    Last Name:
                  </Text>
                  <TextInput
                    spellCheck={false}
                    placeholder="Enter your Last Name"
                    placeholderTextColor="#aaa"
                    style={styles.input}
                  />
                </View>
                {/* Address */}
                <View>
                  <Text className="font-campton-regular text-gray-500 mb-2">
                    Address:
                  </Text>
                  <View style={styles.addressContainer}>
                    <TextInput
                      spellCheck={false}
                      placeholder="Enter your Address"
                      placeholderTextColor="#aaa"
                      style={styles.addressInput}
                    />
                    <FontAwesome5
                      name="map-marker-alt"
                      size={24}
                      color="gray"
                    />
                  </View>
                </View>
              </View>
            </View>
            <CustomButton
              text="Finish Up"
              onPress={() => router.push('/(auth)/verified')}
              className="mb-10"
            />
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#F3F4F6', // Equivalent to bg-gray-100
    borderColor: '#D1D5DB', // Equivalent to border-gray-400
    borderWidth: 1,
    height: 56, // Equivalent to h-14
    paddingHorizontal: 8, // Equivalent to px-2
    paddingBottom: 0, // Equivalent to pb-1
    fontSize: 18, // Equivalent to text-lg
    letterSpacing: 0.5, // Equivalent to tracking-wide
    marginVertical: 8, // Equivalent to my-2
    borderRadius: 8, // Equivalent to rounded-md
    fontFamily: 'Campton-Book',
  },
  addressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8, // Equivalent to px-2
    backgroundColor: '#F3F4F6', // Equivalent to bg-gray-100
    borderRadius: 8, // Equivalent to rounded-md
    borderColor: '#D1D5DB', // Equivalent to border-gray-400
    borderWidth: 1,
    height: 56, // Equivalent to h-14
  },
  addressInput: {
    backgroundColor: '#F3F4F6', // Equivalent to bg-gray-100
    fontSize: 18, // Equivalent to text-lg
    letterSpacing: 0.5, // Equivalent to tracking-wide
    fontFamily: 'Campton-Book',
    height: '100%',
    width: '90%',
  },
});

export default Profile;
