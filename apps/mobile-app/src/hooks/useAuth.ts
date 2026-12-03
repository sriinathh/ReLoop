// @reloop/mobile-app — Hook that exposes auth state from Redux
import type { AuthState } from '@/store';

import { useAppSelector } from './useAppSelector';

export interface UseAuthReturn {
  isAuthenticated: boolean;
  userId: string | null;
  role: AuthState['role'];
  isLoading: boolean;
  error: string | null;
}

export function useAuth(): UseAuthReturn {
  const { isAuthenticated, userId, role, isLoading, error } = useAppSelector(
    (state) => state.auth,
  );
  return { isAuthenticated, userId, role, isLoading, error };
}
