// @reloop/company-dashboard — Authentication hook
'use client';

import { useAppSelector } from './useAppSelector';
import { useAppDispatch } from './useAppDispatch';
import { clearCredentials } from '@/store/slices/auth.slice';

// TODO: Add login/logout mutations via @tanstack/react-query when API is ready

export function useAuth() {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user, role, isLoading } = useAppSelector((state) => state.auth);

  const logout = () => {
    // TODO: Call POST /auth/company/logout API endpoint
    dispatch(clearCredentials());
  };

  const isAdmin = role === 'company_admin';

  return { isAuthenticated, user, role, isLoading, logout, isAdmin };
}
