// @reloop/partner-dashboard — Authentication hook
'use client';

import { useAppSelector } from './useAppSelector';
import { useAppDispatch } from './useAppDispatch';
import { clearCredentials } from '@/store/slices/auth.slice';

// TODO: Add login/logout mutations via @tanstack/react-query when API is ready
// TODO: Add token refresh logic

export function useAuth() {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user, role, isLoading } = useAppSelector(
    (state) => state.auth,
  );

  const logout = () => {
    // TODO: Call POST /auth/partner/logout API endpoint before clearing state
    dispatch(clearCredentials());
  };

  const hasPermission = (_permission: string): boolean => {
    // TODO: Implement permission-based access control
    return isAuthenticated;
  };

  return {
    isAuthenticated,
    user,
    role,
    isLoading,
    logout,
    hasPermission,
  };
}
