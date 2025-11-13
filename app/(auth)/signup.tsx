import { View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { UserPlus, Phone, Lock, User } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useForm, Controller } from 'react-hook-form';

type FormData = {
  phone: string;
  name: string;
  pin: string;
  confirmPin: string;
};

export default function SignUpScreen() {
  const { signUp } = useAuth();
  const { control, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<FormData>({
    defaultValues: { phone: '', name: '', pin: '', confirmPin: '' }
  });
  const pinValue = watch('pin');

  const onSubmit = async (data: FormData) => {
    try {
      await signUp(data.phone, data.pin, data.name);
    } catch (error: any) {
      Alert.alert('Sign Up Failed', error.message);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-light-beige">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} className="px-6">
          <View className="items-center mb-10">
            <View className="w-16 h-16 bg-sprout-green/20 rounded-full items-center justify-center mb-4">
              <UserPlus size={32} className="text-sprout-green" />
            </View>
            <Text className="text-3xl font-inter-bold text-text-primary">Create Account</Text>
            <Text className="text-base font-inter-medium text-text-secondary mt-1">Start managing your farm today</Text>
          </View>

          <View>
            <Controller
              control={control}
              rules={{ required: 'Phone number is required' }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Phone Number"
                  placeholder="9876543210"
                  keyboardType="phone-pad"
                  icon={Phone}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.phone?.message}
                />
              )}
              name="phone"
            />
            <Controller
              control={control}
              rules={{ required: 'Name is required' }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Full Name"
                  placeholder="John Doe"
                  icon={User}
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
              rules={{ required: 'PIN is required', minLength: { value: 4, message: 'PIN must be 4-6 digits' }, maxLength: { value: 6, message: 'PIN must be 4-6 digits' } }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Set PIN"
                  placeholder="••••"
                  secureTextEntry
                  keyboardType="number-pad"
                  icon={Lock}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.pin?.message}
                  maxLength={6}
                />
              )}
              name="pin"
            />
            <Controller
              control={control}
              rules={{ required: 'Please confirm your PIN', validate: value => value === pinValue || 'The PINs do not match' }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Confirm PIN"
                  placeholder="••••"
                  secureTextEntry
                  keyboardType="number-pad"
                  icon={Lock}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.confirmPin?.message}
                  maxLength={6}
                />
              )}
              name="confirmPin"
            />
            
            <Button label="Sign Up" onPress={handleSubmit(onSubmit)} isLoading={isSubmitting} />
          </View>

          <View className="flex-row justify-center mt-8">
            <Text className="text-text-secondary font-inter-medium">Already have an account? </Text>
            <Link href="/login" asChild>
              <TouchableOpacity>
                <Text className="font-inter-bold text-farm-orange">Login</Text>
              </TouchableOpacity>
            </Link>
          </View>
          <View className="h-4" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
