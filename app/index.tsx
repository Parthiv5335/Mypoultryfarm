import { Redirect } from 'expo-router';
import { useAuth } from '@/context/AuthContext';

export default function StartPage() {
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return null; // Or a loading indicator
  }

  if (!session) {
    return <Redirect href="/login" />;
  }

  return <Redirect href="/(tabs)" />;
}
