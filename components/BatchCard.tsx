import { View, Text } from 'react-native';

type Batch = {
  id: string;
  name: string;
  startDate: string;
  breed: string;
  liveBirds: number;
  fcr: number;
  age: number;
};

export default function BatchCard({ batch }: { batch: Batch }) {
  return (
    <View className="w-64 bg-white rounded-card p-4 shadow-md shadow-soil-brown/10 border border-black/5">
      <View className="flex-row justify-between items-start">
        <View>
          <Text className="font-inter-bold text-lg text-text-primary">{batch.name}</Text>
          <Text className="font-inter-medium text-sm text-text-secondary">{batch.breed}</Text>
        </View>
        <View className="bg-beige px-2 py-1 rounded">
          <Text className="font-inter-semibold text-xs text-soil-brown">{batch.age} days</Text>
        </View>
      </View>

      <View className="mt-4 space-y-2">
        <View className="flex-row justify-between">
          <Text className="font-inter-medium text-text-secondary">Live Birds</Text>
          <Text className="font-inter-semibold text-text-primary">{batch.liveBirds.toLocaleString('en-IN')}</Text>
        </View>
        <View className="flex-row justify-between">
          <Text className="font-inter-medium text-text-secondary">FCR</Text>
          <Text className="font-inter-semibold text-text-primary">{batch.fcr.toFixed(2)}</Text>
        </View>
      </View>
      
      <View className="mt-4 border-t border-black/5 pt-3">
        <Text className="text-center font-inter-semibold text-farm-orange">View Details</Text>
      </View>
    </View>
  );
}
