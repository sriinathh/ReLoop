// @reloop/company-dashboard — Authentication Redux slice
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// TODO: Import CompanyUser, CompanyRole from @reloop/types when package is built

export type CompanyRole = 'company_admin' | 'company_employee';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: CompanyRole;
  companyId: string;
  companyName: string;
  department?: string;
  avatar?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  accessToken: string | null;
  role: CompanyRole | null;
  isLoading: boolean;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  accessToken: null,
  role: null,
  isLoading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: AuthUser; accessToken: string }>,
    ) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.role = action.payload.user.role;
    },
    clearCredentials: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.accessToken = null;
      state.role = null;
    },
    setAuthLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    updateUser: (state, action: PayloadAction<Partial<AuthUser>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
  },
});

export const { setCredentials, clearCredentials, setAuthLoading, updateUser } =
  authSlice.actions;
export default authSlice.reducer;
