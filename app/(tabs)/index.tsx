import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PlusCircle, UserCircle } from 'lucide-react-native';
import BatchCard from '@/components/BatchCard';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import { getBatchesForUser } from '@/lib/database';
import { useIsFocused } from '@react-navigation/native';
import { router } from 'expo-router';

export default function DashboardScreen() {
  const { session } = useAuth();
  const [batches, setBatches] = useState<any[]>([]);
  const isFocused = useIsFocused();

  useEffect(() => {
    const loadData = async () => {
      if (session?.phone && isFocused) {
        const userBatches = await getBatchesForUser(session.phone);
        setBatches(userBatches);
      }
    };
    loadData();
  }, [session, isFocused]);

  return (
    <SafeAreaView className="flex-1 bg-light-beige">
      <ScrollView>
        {/* Header */}
        <View className="px-6 pt-6 pb-4 flex-row justify-between items-center">
          <View>
            <Text className="text-3xl font-inter-bold text-text-primary">Dashboard</Text>
            <Text className="text-base font-inter-medium text-text-secondary">Welcome, {session?.name || 'Farmer'}</Text>
          </View>
          <UserCircle size={36} color="#856A4B" />
        </View>

        {/* My Batches */}
        <View className="mb-8">
          <Text className="text-xl font-inter-semibold text-text-primary px-6 mb-3">My Batches</Text>
          {batches.length > 0 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, gap: 16 }}>
              {batches.map(batch => <BatchCard key={batch.id} batch={batch} />)}
            </ScrollView>
          ) : (
             <View className="px-6">
                <View className="bg-white/70 rounded-card p-6 items-center border border-dashed border-text-secondary/50">
                    <Text className="font-inter-semibold text-text-primary">No active batches</Text>
                    <Text className="text-text-secondary text-center mt-1">Start a new batch to begin tracking your farm's progress.</Text>
                </View>
             </View>
          )}
        </View>

        {/* Quick Actions */}
        <View className="px-6">
          <Text className="text-xl font-inter-semibold text-text-primary mb-3">Quick Actions</Text>
          <View className="space-y-4">
            <TouchableOpacity onPress={() => router.push('/daily-entry')}>
                <View className="bg-white p-4 rounded-card flex-row items-center shadow-sm shadow-soil-brown/10">
                <PlusCircle size={24} className="text-farm-orange" />
                <Text className="font-inter-semibold text-text-primary text-base ml-4">Add Daily Entry</Text>
                </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/new-batch')}>
                <View className="bg-white p-4 rounded-card flex-row items-center shadow-sm shadow-soil-brown/10">
                <PlusCircle size={24} className="text-sprout-green" />
                <Text className="font-inter-semibold text-text-primary text-base ml-4">Start a New Batch</Text>
                </View>
            </TouchableOpacity>
          </View>
        </View>
        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
