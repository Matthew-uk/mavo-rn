// src/store/authStore.ts
import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import {
  loginUser,
  logoutUser,
  getCurrentUser,
  signUpUser,
} from '@/services/authService';

interface AuthState {
  user: any;
  token: string | null;
  authenticated: boolean;
  authLoading: boolean;
  setUser: (user: any) => void;
  setToken: (token: string | null) => void;
  setAuthenticated: (status: boolean) => void;
  setAuthLoading: (status: boolean) => void;
  loadToken: () => Promise<void>;
  login: (email: string, password: string) => Promise<any>;
  logout: () => Promise<void>;
}

interface NewUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string;
  role: 'car_owner' | 'driver';
  setFirstName: (firstName: string) => void;
  setLastName: (lastName: string) => void;
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setPhoneNumber: (phoneNumber: string) => void;
  setRole: (role: 'car_owner' | 'driver' | undefined) => void;
  resetUser: () => void;
  setUserDetails: (userDetails: NewUser) => void;
  getUserDetails: () => void;
}

export const useNewUserStore = create<NewUser>((set) => ({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  phoneNumber: '',
  role: 'car_owner',
  setFirstName: (firstName: string) => set({ firstName }),
  setLastName: (lastName: string) => set({ lastName }),
  setEmail: (email: string) => set({ email }),
  setPassword: (password: string) => set({ password }),
  setPhoneNumber: (phoneNumber: string) => set({ phoneNumber }),
  setRole: (role: 'car_owner' | 'driver' | undefined) => set({ role }),
  resetUser: () =>
    set({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      phoneNumber: '',
      role: 'car_owner',
    }),
  setUserDetails: (userDetails: NewUser) =>
    set({
      firstName: userDetails.firstName,
      lastName: userDetails.lastName,
      email: userDetails.email,
      password: userDetails.password,
      phoneNumber: userDetails.phoneNumber,
      role: userDetails.role,
    }),
  getUserDetails: () => {
    const state = useNewUserStore.getState();
    return {
      firstName: state.firstName,
      lastName: state.lastName,
      email: state.email,
      password: state.password,
      phoneNumber: state.phoneNumber,
      role: state.role,
    };
  },
}));

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  authenticated: false,
  authLoading: true,
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  setAuthenticated: (status) => set({ authenticated: status }),
  setAuthLoading: (status) => set({ authLoading: status }),
  loadToken: async () => {
    set({ authLoading: true });
    try {
      const token = await SecureStore.getItemAsync('token');
      if (token) {
        set({ token, authenticated: true });
        const userData = await getCurrentUser();
        set({ user: userData });
      } else {
        set({ token: null, authenticated: false });
      }
    } catch (error) {
      console.error('Error loading token:', error);
      set({ token: null, authenticated: false });
    } finally {
      set({ authLoading: false });
    }
  },
  login: async (email, password) => {
    try {
      const data = await loginUser(email, password);
      await SecureStore.setItemAsync('token', data.token);
      set({ token: data.token, authenticated: true, user: data.user });
      return data;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },
  signUp: async (email: string, password: string, role: string) => {
    try {
      const data = await signUpUser(email, password, role);
    } catch (error) {
      console.error('Sign up failed:', error);
      throw error;
    }
  },
  logout: async () => {
    await logoutUser();
    await SecureStore.deleteItemAsync('token');
    set({ token: null, authenticated: false, user: null });
  },
}));
