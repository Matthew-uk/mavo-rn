import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import CustomButton from '@/components/Button';
import Back from '@/components/Back';
import { router } from 'expo-router';
import { useAuthStore } from '@/store/authStore';

type LoginForm = {
  email: string;
  password: string;
};

const Login = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();
  const { login, authLoading } = useAuthStore(); // authLoading from context to track loading state
  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async (data: LoginForm) => {
    Keyboard.dismiss();
    setLoading(true);

    try {
      const response = await login(data.email, data.password);
      console.log(response);

      // Assuming `onLogin` handles setting the user and token
      Alert.alert('Success', 'Login successful!', [
        { text: 'OK', onPress: () => console.log('User Logged In') },
      ]);
      //   Alert.alert('Success', 'Login successful!', [
      //     { text: 'OK', onPress: () => router.replace('/(dashboard)') },
      //   ]);
    } catch (error: any) {
      // let errorMessage = error.response.data.message;
      console.error('Login error:', error.response.data.message);

      let errorMessage =
        error.response.data.message || 'An error occurred. Please try again.';
      if (error.message.includes('invalid'))
        errorMessage = 'Invalid email or password.';
      if (error.message.includes('network'))
        errorMessage = 'Network error. Please check your connection.';

      Alert.alert(
        'Login Failed',
        (errorMessage as string) ||
          error.message ||
          'An error occurred. Please try again.',
        [{ text: 'OK', onPress: () => console.log('OK Pressed') }],
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.innerContainer}>
            <View style={styles.header}>
              <TouchableOpacity
                className="w-10 h-10 rounded-full items-center justify-center"
                onPress={() => router.push('/')}
              >
                <Back />
              </TouchableOpacity>
            </View>

            <View style={styles.formContainer}>
              <Text style={styles.title}>Login</Text>

              {/* Email Input */}
              <View style={styles.inputWrapper}>
                <Text style={styles.label}>Email:</Text>
                <Controller
                  control={control}
                  name="email"
                  rules={{
                    required: 'Email is required',
                    pattern: {
                      value:
                        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                      message: 'Invalid email format',
                    },
                  }}
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={styles.input}
                      placeholder="Enter your email"
                      value={value}
                      onChangeText={onChange}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      className="font-campton-regular border border-primary placeholder:text-gray-500"
                    />
                  )}
                />
                {errors.email && (
                  <Text style={styles.error}>{errors.email.message}</Text>
                )}
              </View>

              {/* Password Input */}
              <View style={styles.inputWrapper}>
                <Text style={styles.label}>Password:</Text>
                <Controller
                  control={control}
                  name="password"
                  rules={{ required: 'Password is required' }}
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={styles.input}
                      placeholder="Enter your password"
                      value={value}
                      onChangeText={onChange}
                      secureTextEntry
                      className="font-campton-regular border border-primary placeholder:text-gray-500"
                    />
                  )}
                />
                {errors.password && (
                  <Text style={styles.error}>{errors.password.message}</Text>
                )}
              </View>

              {/* Login Button */}
              <CustomButton
                text={loading ? 'Loading...' : 'Sign In'}
                onPress={handleSubmit(handleLogin)}
                disabled={loading}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  formContainer: {
    justifyContent: 'center',
    minHeight: '60%',
  },
  title: {
    fontSize: 32,
    fontFamily: 'Campton-SemiBold',
    marginBottom: 16,
  },
  inputWrapper: {
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    fontFamily: 'Campton-Book',
    color: 'gray',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#FFF',
    height: 56,
    paddingHorizontal: 12,
    fontSize: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#043927',
  },
  error: {
    fontSize: 12,
    color: 'red',
    marginTop: 4,
  },
});

export default Login;
