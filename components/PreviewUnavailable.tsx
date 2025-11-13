import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ShieldAlert } from 'lucide-react-native';
import { Button } from './ui/Button';

export default function PreviewUnavailable() {
  return (
    <SafeAreaView className="flex-1 bg-light-beige items-center justify-center p-6">
      <View className="bg-white rounded-card p-8 items-center border border-black/10 shadow-md shadow-soil-brown/10">
        <ShieldAlert size={48} className="text-farm-orange mb-4" />
        <Text className="text-xl font-inter-bold text-text-primary text-center mb-2">Feature Not Available in Preview</Text>
        <Text className="text-base text-text-secondary text-center mb-6">
          Backup and Restore features require native file system access and are not available in the web editor.
        </Text>
        <Text className="text-base text-text-secondary text-center">
          Please run the app on a mobile device or simulator to use this functionality.
        </Text>
      </View>
    </SafeAreaView>
  );
}
