// @reloop/admin-dashboard — Authentication hook
'use client';

import { useAppSelector } from './useAppSelector';
import { useAppDispatch } from './useAppDispatch';
import { clearCredentials } from '@/store/slices/auth.slice';
import type { AdminRole } from '@/types';

// TODO: Add login/logout mutations via @tanstack/react-query when API is ready
// TODO: Add token refresh logic
// TODO: Add role-based permission matrix

export function useAuth() {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user, role, isLoading } = useAppSelector(
    (state) => state.auth,
  );

  const logout = () => {
    // TODO: Call POST /auth/logout API endpoint before clearing state
    dispatch(clearCredentials());
  };

  const hasRole = (requiredRole: AdminRole): boolean => {
    if (!role) return false;
    const roleHierarchy: AdminRole[] = ['moderator', 'admin', 'super_admin'];
    return roleHierarchy.indexOf(role) >= roleHierarchy.indexOf(requiredRole);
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
    hasRole,
    hasPermission,
  };
}
