import { View, Text, ScrollView, KeyboardAvoidingView, Platform, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Feather, Hash, Calendar, Type, StickyNote } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useForm, Controller } from 'react-hook-form';
import { createBatch } from '@/lib/database';
import { useState } from 'react';
import { DatePicker } from '@/components/ui/DatePicker';

type FormData = {
  name: string;
  initialCount: string;
  startDate: Date;
  breed: string;
  notes: string;
};

export default function NewBatchScreen() {
  const { session } = useAuth();
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    defaultValues: { name: '', initialCount: '', startDate: new Date(), breed: '', notes: '' }
  });
  const [showDatePicker, setShowDatePicker] = useState(false);

  const onSubmit = async (data: FormData) => {
    if (!session) {
      Alert.alert('Error', 'You must be logged in to create a batch.');
      return;
    }
    try {
      await createBatch({
        ...data,
        initialCount: parseInt(data.initialCount, 10),
        startDate: data.startDate.toISOString(),
      }, session.phone);
      Alert.alert('Success', 'New batch has been created successfully.', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error: any) {
      Alert.alert('Creation Failed', error.message);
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
            <View className="w-16 h-16 bg-sprout-green/20 rounded-full items-center justify-center mb-4">
              <Feather name="plus-circle" size={32} className="text-sprout-green" />
            </View>
            <Text className="text-3xl font-inter-bold text-text-primary">Start a New Batch</Text>
            <Text className="text-base font-inter-medium text-text-secondary mt-1">Enter the details for your new batch</Text>
          </View>

          <View>
            <Controller
              control={control}
              rules={{ required: 'Batch name is required' }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Batch Name"
                  placeholder="e.g., Summer Batch 2025"
                  icon={Feather}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.name?.message}
                />
              )}
              name="name"
            />
            
            <Controller
              control={control}
              rules={{ required: 'Initial bird count is required', pattern: { value: /^[0-9]+$/, message: 'Must be a valid number' } }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Initial Bird Count"
                  placeholder="e.g., 500"
                  keyboardType="number-pad"
                  icon={Hash}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.initialCount?.message}
                />
              )}
              name="initialCount"
            />

            <Controller
              control={control}
              name="startDate"
              render={({ field: { value, onChange } }) => (
                <>
                  <TouchableOpacity onPress={() => setShowDatePicker(true)} className="mb-4">
                    <Input
                      label="Start Date"
                      value={value.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                      editable={false}
                      icon={Calendar}
                    />
                  </TouchableOpacity>
                  <DatePicker
                    value={value}
                    show={showDatePicker}
                    onChange={(event, newDate) => {
                      setShowDatePicker(false);
                      if (newDate) {
                        onChange(newDate);
                      }
                    }}
                  />
                </>
              )}
            />

            <Controller
              control={control}
              name="breed"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Breed (Optional)"
                  placeholder="e.g., Cobb 500"
                  icon={Type}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.breed?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="notes"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Notes (Optional)"
                  placeholder="Any initial notes about this batch"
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
            <Button label="Create Batch" onPress={handleSubmit(onSubmit)} isLoading={isSubmitting} />
            <View className="h-4" />
            <Button label="Cancel" variant="secondary" onPress={() => router.back()} />
          </View>
          <View className="h-8" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
