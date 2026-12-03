// @reloop/mobile-app — Redux slice for user profile state
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

export interface UserAddress {
  id: string;
  label: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  avatarUrl: string | null;
  ecoPoints: number;
  totalRecycled: number; // kg
  co2Saved: number;      // kg
  createdAt: string;
}

export interface UserState {
  profile: UserProfile | null;
  addresses: UserAddress[];
  isLoading: boolean;
  error: string | null;
}

const initialState: UserState = {
  profile: null,
  addresses: [],
  isLoading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setProfile(state, action: PayloadAction<UserProfile>) {
      state.profile = action.payload;
      state.error = null;
    },
    updateProfile(state, action: PayloadAction<Partial<UserProfile>>) {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },
    setAddresses(state, action: PayloadAction<UserAddress[]>) {
      state.addresses = action.payload;
    },
    clearUser(state) {
      state.profile = null;
      state.addresses = [];
      state.error = null;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const { setProfile, updateProfile, setAddresses, clearUser, setLoading, setError } =
  userSlice.actions;
export default userSlice.reducer;
