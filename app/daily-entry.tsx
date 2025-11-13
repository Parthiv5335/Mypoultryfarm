import { View, Text, ScrollView, KeyboardAvoidingView, Platform, Alert, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Feather, Hash, Droplet, StickyNote, Weight, Scale } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useForm, Controller } from 'react-hook-form';
import { createDailyEntry, getBatchesForUser } from '@/lib/database';
import { useEffect, useState } from 'react';
import { SegmentedControl } from '@/components/ui/SegmentedControl';

type FormData = {
  batchId: string;
  mortality: string;
  feedBags: string;
  feedType: 'pre-starter' | 'starter' | 'finisher';
  recordBodyWeight: boolean;
  avgBodyWeightKg?: string;
  bodyWeightSampleCount?: string;
  notes: string;
};

const feedTypes = ['pre-starter', 'starter', 'finisher'] as const;

export default function DailyEntryScreen() {
  const { session } = useAuth();
  const params = useLocalSearchParams();
  const [batches, setBatches] = useState<{id: string, name: string}[]>([]);

  const { control, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<FormData>({
    defaultValues: {
      batchId: params.batchId as string || '',
      mortality: '',
      feedBags: '',
      feedType: 'starter',
      recordBodyWeight: false,
      avgBodyWeightKg: '',
      bodyWeightSampleCount: '',
      notes: ''
    }
  });

  const recordBodyWeight = watch('recordBodyWeight');

  useEffect(() => {
    const loadBatches = async () => {
      if (session?.phone) {
        const userBatches = await getBatchesForUser(session.phone, true);
        setBatches(userBatches.map(b => ({ id: b.id, name: b.name })));
        // If no batch is pre-selected, select the first one
        if (!params.batchId && userBatches.length > 0) {
            control._reset({ ...control._defaultValues, batchId: userBatches[0].id });
        }
      }
    };
    loadBatches();
  }, [session]);

  const onSubmit = async (data: FormData) => {
    if (!session) {
      Alert.alert('Error', 'You must be logged in.');
      return;
    }
    if (!data.batchId) {
        Alert.alert('Error', 'Please select a batch.');
        return;
    }
    try {
      await createDailyEntry({
        ...data,
        date: new Date().toISOString(),
        mortality: parseInt(data.mortality, 10) || 0,
        feedBags: parseFloat(data.feedBags) || 0,
        avgBodyWeightKg: data.recordBodyWeight ? parseFloat(data.avgBodyWeightKg || '0') : null,
        bodyWeightSampleCount: data.recordBodyWeight ? parseInt(data.bodyWeightSampleCount || '0', 10) : null,
      }, session.phone);
      Alert.alert('Success', 'Daily entry has been saved.', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error: any) {
      Alert.alert('Save Failed', error.message);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-light-beige">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6">
          <View className="items-center my-8">
            <View className="w-16 h-16 bg-farm-orange/20 rounded-full items-center justify-center mb-4">
              <Feather name="edit-3" size={32} className="text-farm-orange" />
            </View>
            <Text className="text-3xl font-inter-bold text-text-primary">Add Daily Entry</Text>
            <Text className="text-base font-inter-medium text-text-secondary mt-1">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}</Text>
          </View>

          <View>
            <Controller
              control={control}
              name="batchId"
              rules={{ required: 'Please select a batch' }}
              render={({ field: { onChange, value } }) => (
                <View className="mb-4">
                    <Text className="text-base font-inter-medium text-text-secondary mb-2">Batch</Text>
                    <SegmentedControl options={batches.map(b => b.id)} value={value} onChange={onChange} />
                    {errors.batchId && <Text className="text-red-500 text-sm mt-1">{errors.batchId.message}</Text>}
                </View>
              )}
            />

            <Controller
              control={control}
              rules={{ required: 'Mortality is required', pattern: { value: /^[0-9]+$/, message: 'Must be a valid number' } }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Mortality"
                  placeholder="e.g., 5"
                  keyboardType="number-pad"
                  icon={Droplet}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.mortality?.message}
                />
              )}
              name="mortality"
            />
            
            <Controller
              control={control}
              rules={{ required: 'Feed amount is required', pattern: { value: /^[0-9]*\.?[0-9]*$/, message: 'Must be a valid number' } }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Feed Consumed (in bags)"
                  placeholder="e.g., 12.5"
                  keyboardType="decimal-pad"
                  icon={Hash}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.feedBags?.message}
                />
              )}
              name="feedBags"
            />

            <Controller
                control={control}
                name="feedType"
                render={({ field: { onChange, value } }) => (
                    <View className="mb-4">
                        <Text className="text-base font-inter-medium text-text-secondary mb-2">Feed Type</Text>
                        <SegmentedControl options={feedTypes} value={value} onChange={onChange} />
                    </View>
                )}
            />

            <View className="bg-white/70 p-4 rounded-lg border border-black/5 mb-4">
                <View className="flex-row justify-between items-center">
                    <Text className="text-base font-inter-semibold text-text-primary">Record Body Weight</Text>
                    <Controller
                        control={control}
                        name="recordBodyWeight"
                        render={({ field: { onChange, value } }) => (
                            <Switch
                                trackColor={{ false: "#EAE0D1", true: "#8BC34A" }}
                                thumbColor={"#f4f3f4"}
                                onValueChange={onChange}
                                value={value}
                            />
                        )}
                    />
                </View>
                {recordBodyWeight && (
                    <View className="mt-4 border-t border-black/10 pt-4">
                        <Controller
                            control={control}
                            name="avgBodyWeightKg"
                            rules={{ required: recordBodyWeight ? 'Avg. weight is required' : false, pattern: { value: /^[0-9]*\.?[0-9]*$/, message: 'Must be a valid number' } }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <Input label="Avg. Body Weight (kg)" placeholder="e.g., 0.850" icon={Weight} keyboardType="decimal-pad" onChangeText={onChange} value={value} onBlur={onBlur} error={errors.avgBodyWeightKg?.message} />
                            )}
                        />
                        <Controller
                            control={control}
                            name="bodyWeightSampleCount"
                            rules={{ required: recordBodyWeight ? 'Sample size is required' : false, pattern: { value: /^[0-9]+$/, message: 'Must be a valid number' } }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <Input label="Sample Size" placeholder="e.g., 20" icon={Scale} keyboardType="number-pad" onChangeText={onChange} value={value} onBlur={onBlur} error={errors.bodyWeightSampleCount?.message} />
                            )}
                        />
                    </View>
                )}
            </View>

            <Controller
              control={control}
              name="notes"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Notes (Optional)"
                  placeholder="Any observations..."
                  icon={StickyNote}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.notes?.message}
                  multiline
                  numberOfLines={3}
                  className="h-24 pt-4"
                />
              )}
            />
            
            <View className="h-4" />
            <Button label="Save Entry" onPress={handleSubmit(onSubmit)} isLoading={isSubmitting} />
            <View className="h-4" />
            <Button label="Cancel" variant="secondary" onPress={() => router.back()} />
          </View>
          <View className="h-8" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
