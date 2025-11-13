import { View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';
import { Phone, Lock, Feather } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useForm, Controller } from 'react-hook-form';

type FormData = {
  phone: string;
  pin: string;
};

export default function LoginScreen() {
  const { signIn } = useAuth();
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    defaultValues: { phone: '', pin: '' }
  });

  const onSubmit = async (data: FormData) => {
    try {
      await signIn(data.phone, data.pin);
    } catch (error: any) {
      Alert.alert('Login Failed', error.message);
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
            <View className="w-16 h-16 bg-farm-orange/20 rounded-full items-center justify-center mb-4">
              <Feather name="feather" size={32} className="text-farm-orange" />
            </View>
            <Text className="text-3xl font-inter-bold text-text-primary">Welcome Back</Text>
            <Text className="text-base font-inter-medium text-text-secondary mt-1">Login to manage your farm</Text>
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
                  autoCapitalize="none"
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
              rules={{ required: 'PIN is required', minLength: { value: 4, message: 'PIN must be 4-6 digits' }, maxLength: { value: 6, message: 'PIN must be 4-6 digits' } }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="PIN"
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

            <TouchableOpacity className="items-end mb-6">
              <Text className="font-inter-semibold text-farm-orange">Forgot PIN?</Text>
            </TouchableOpacity>
            
            <Button label="Login" onPress={handleSubmit(onSubmit)} isLoading={isSubmitting} />
          </View>

          <View className="flex-row justify-center mt-8">
            <Text className="text-text-secondary font-inter-medium">Don't have an account? </Text>
            <Link href="/signup" asChild>
              <TouchableOpacity>
                <Text className="font-inter-bold text-farm-orange">Sign Up</Text>
              </TouchableOpacity>
            </Link>
          </View>
          <View className="h-4" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
