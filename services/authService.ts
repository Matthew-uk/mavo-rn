import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const API =
  process.env.EXPO_PUBLIC_API_URL || 'https://mavo-backend.onrender.com';
const TOKEN_KEY = 'token';

export const loginUser = async (email: string, password: string) => {
  const response = await axios.post(`${API}/api/auth/login`, {
    email,
    password,
  });
  //   console.log('Login response:', response.data.token);
  await SecureStore.setItemAsync(TOKEN_KEY, response.data.token);
  const token = SecureStore.getItem(TOKEN_KEY);
  console.log('Token from SecureStore:', token);
  axios.defaults.headers.common[
    'Authorization'
  ] = `Bearer ${response.data.token}`;
  return response.data;
};

export const logoutUser = async () => {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
  delete axios.defaults.headers.common['Authorization'];
};

export const getCurrentUser = async () => {
  const token = await SecureStore.getItemAsync(TOKEN_KEY);
  if (!token) return null;
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  try {
    const response = await axios.get(`${API}/api/auth/me`);
    console.log('Current user response:', response.data);
    return response.data.user;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
};

export const signUpUser = async (
  email: string,
  password: string,
  role: string,
) => {
  try {
    const response = await axios.post(`${API}/api/auth/register`, {
      email,
      password,
      role,
    });
    console.log('Sign up response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};
