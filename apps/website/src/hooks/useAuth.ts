// @reloop/website — Authentication hook (minimal for public site)
'use client';

import { useAppSelector } from './useAppSelector';
import { useAppDispatch } from './useAppDispatch';
import { clearCredentials } from '@/store/slices/auth.slice';

// TODO: Add login/logout mutations via @tanstack/react-query when API is ready

export function useAuth() {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user, isLoading } = useAppSelector((state) => state.auth);
  const logout = () => { dispatch(clearCredentials()); };
  return { isAuthenticated, user, isLoading, logout };
}
