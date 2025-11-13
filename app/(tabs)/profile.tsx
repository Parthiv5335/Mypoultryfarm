import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';

export default function ProfileScreen() {
  const { signOut } = useAuth();

  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-light-beige p-6">
      <Text className="text-lg font-inter-semibold text-text-primary mb-8">Profile Screen</Text>
      <Button label="Sign Out" onPress={signOut} variant="secondary" />
    </SafeAreaView>
  );
}
