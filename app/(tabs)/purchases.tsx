import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PurchasesScreen() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-light-beige">
      <Text className="text-lg font-inter-semibold text-text-primary">Purchases Screen</Text>
    </SafeAreaView>
  );
}
