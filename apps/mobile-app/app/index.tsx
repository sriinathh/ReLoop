// @reloop/mobile-app — Entry redirect: routes to auth or tabs based on Redux auth state
import { Redirect } from 'expo-router';
import { useAuth } from '@/hooks';

export default function Index(): React.JSX.Element {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }
  return <Redirect href="/onboarding" />;
}
