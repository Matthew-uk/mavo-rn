import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Dropdown } from 'react-native-element-dropdown';
import DatePicker from '@dietime/react-native-date-picker';
import CustomButton from '@/components/Button';

const RequestDriver = () => {
  const router = useRouter();
  const [serviceType, setServiceType] = useState(null);
  const [address, setAddress] = useState('');
  const [startDate, setStartDate] = useState(new Date());
  const [fragrance, setFragrance] = useState(null);
  const [familySize, setFamilySize] = useState(null);
  const [fragrancePreference, setFragrancePreference] = useState(null);
  const [additionalRequests, setAdditionalRequests] = useState('');
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);

  const getRequestDetails = () => {
    const requestDetails = {
      serviceType,
      address,
      startDate,
      fragrance,
      familySize,
      fragrancePreference,
      additionalRequests,
    };
    console.log('Request Details:', requestDetails);
    router.push('/select-plans');
  };

  const serviceTypes = [
    { label: 'Personal Driver', value: 'personal_driver' },
    { label: 'Office Driver', value: 'office_driver' },
    { label: 'School Runs Driver', value: 'school_runs_driver' },
    // Add more service types as needed
  ];

  const fragrances = [
    { label: 'None', value: 'none' },
    { label: 'Floral', value: 'floral' },
    { label: 'Citrus', value: 'citrus' },
    // Add more fragrances as needed
  ];

  const familySizes = [
    { label: '1', value: 1 },
    { label: '2', value: 2 },
    { label: '3', value: 3 },
    { label: '4', value: 4 },
    { label: '5', value: 5 },
  ];

  const fragrancePreferences = [
    { label: 'Mild', value: 'mild' },
    { label: 'Strong', value: 'strong' },
  ];

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView className="flex-1 bg-white">
          {/* Header */}
          <View className="flex-row items-center px-5 py-4">
            <TouchableOpacity
              className="p-2 -ml-2"
              onPress={() => router.back()}
            >
              <Ionicons name="chevron-back" size={24} color="black" />
            </TouchableOpacity>
            <Text className="text-2xl font-semibold ml-2 font-campton-semi-bold">
              Request a Driver
            </Text>
          </View>

          <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
            <View className="px-5 space-y-4">
              {/* Service Type */}
              <View>
                <Text className="text-base text-gray-600 mb-2 font-campton-regular">
                  Service Type
                </Text>
                <Dropdown
                  data={serviceTypes}
                  itemTextStyle={styles.dropdownTextStyle}
                  labelField="label"
                  valueField="value"
                  placeholder="Select service type"
                  value={serviceType}
                  onChange={(item) => setServiceType(item.value)}
                  style={styles.dropdown}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  iconStyle={styles.iconStyle}
                  renderRightIcon={() => (
                    <Ionicons name="chevron-down" size={20} color="gray" />
                  )}
                />
              </View>

              {/* Address */}
              <View>
                <Text className="text-base text-gray-600 mb-2 font-campton-regular">
                  Address
                </Text>
                <View className="relative">
                  <TextInput
                    placeholder="Enter your address"
                    value={address}
                    onChangeText={setAddress}
                    style={styles.input}
                    placeholderTextColor="#9CA3AF"
                    className="font-campton-regular"
                  />
                  <TouchableOpacity className="absolute right-4 top-4">
                    <Ionicons name="location-outline" size={20} color="gray" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Start Date */}
              <View>
                <Text className="text-base text-gray-600 mb-2 font-campton-regular">
                  Start Date
                </Text>
                <TouchableOpacity
                  className="flex-row items-center justify-between bg-gray-50 rounded-lg p-4"
                  onPress={() => setDatePickerVisible(true)}
                >
                  <Text className="text-gray-500 font-campton-regular">
                    {startDate ? startDate.toDateString() : 'Select start date'}
                  </Text>
                  <Ionicons name="calendar-outline" size={20} color="gray" />
                </TouchableOpacity>
                <Modal
                  transparent={true}
                  animationType="slide"
                  visible={isDatePickerVisible}
                  onRequestClose={() => setDatePickerVisible(false)}
                >
                  <View className="flex-1 justify-center bg-black/50">
                    <View className="bg-white mx-5 p-5 rounded-lg font-campton-regular">
                      <DatePicker
                        value={startDate}
                        onChange={setStartDate}
                        format="yyyy-mm-dd"
                        startYear={new Date().getFullYear()}
                        endYear={new Date().getFullYear()}
                        fontSize={15}
                      />
                      <TouchableOpacity
                        className="mt-4 bg-green-900 py-2 rounded-lg items-center"
                        onPress={() => setDatePickerVisible(false)}
                      >
                        <Text className="text-white font-campton-semi-bold text-base">
                          Confirm
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </Modal>
              </View>

              {/* Fragrance */}
              <View>
                <View className="flex-row items-center mb-2">
                  <Text className="text-base text-gray-600 font-campton-regular">
                    Fragrance
                  </Text>
                  <Text className="text-red-500 ml-1">*</Text>
                </View>
                <Dropdown
                  data={fragrances}
                  itemTextStyle={styles.dropdownTextStyle}
                  labelField="label"
                  valueField="value"
                  placeholder="Select fragrance"
                  value={fragrance}
                  onChange={(item) => setFragrance(item.value)}
                  style={styles.dropdown}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  iconStyle={styles.iconStyle}
                  renderRightIcon={() => (
                    <Ionicons name="chevron-down" size={20} color="gray" />
                  )}
                />
              </View>

              {/* Family Size */}
              <View>
                <Text className="text-base text-gray-600 mb-2 font-campton-regular">
                  Family Size
                </Text>
                <Dropdown
                  data={familySizes}
                  itemTextStyle={styles.dropdownTextStyle}
                  labelField="label"
                  valueField="value"
                  placeholder="Select family size"
                  value={familySize}
                  onChange={(item) => setFamilySize(item.value)}
                  style={styles.dropdown}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  iconStyle={styles.iconStyle}
                  renderRightIcon={() => (
                    <Ionicons name="chevron-down" size={20} color="gray" />
                  )}
                />
              </View>

              {/* Fragrance Preference */}
              <View>
                <Text className="text-base text-gray-600 mb-2 font-campton-regular">
                  Fragrance Preference
                </Text>
                <Dropdown
                  data={fragrancePreferences}
                  itemTextStyle={styles.dropdownTextStyle}
                  labelField="label"
                  valueField="value"
                  placeholder="Select fragrance preference"
                  value={fragrancePreference}
                  onChange={(item) => setFragrancePreference(item.value)}
                  style={styles.dropdown}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  iconStyle={styles.iconStyle}
                  renderRightIcon={() => (
                    <Ionicons name="chevron-down" size={20} color="gray" />
                  )}
                />
              </View>

              {/* Additional Requests */}
              <View>
                <Text className="text-base text-gray-600 mb-2 font-campton-regular">
                  Additional Requests
                </Text>
                <TextInput
                  placeholder="Leave a note"
                  value={additionalRequests}
                  onChangeText={setAdditionalRequests}
                  style={styles.textArea}
                  placeholderTextColor="#9CA3AF"
                  multiline
                  numberOfLines={4}
                  className="font-campton-regular"
                />
              </View>
            </View>
          </ScrollView>

          {/* Proceed Button */}
          <View className="px-5">
            <CustomButton text="Proceed" onPress={getRequestDetails} />
          </View>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  dropdown: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 16,
  },
  dropdownTextStyle: { fontFamily: 'Campton-Book' },
  placeholderStyle: {
    fontSize: 16,
    color: '#9CA3AF',
    fontFamily: 'Campton-Book',
  },
  selectedTextStyle: {
    fontSize: 16,
    color: '#1F2937',
    fontFamily: 'Campton-Book',
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  input: {
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    color: '#1F2937',
  },
  textArea: {
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    color: '#1F2937',
    height: 120,
    textAlignVertical: 'top',
  },
});

export default RequestDriver;
