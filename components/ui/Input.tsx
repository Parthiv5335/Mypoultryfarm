import { TextInput, View, Text, TextInputProps } from 'react-native';
import { styled } from 'nativewind';
import { LucideIcon } from 'lucide-react-native';

const StyledInput = styled(TextInput);

interface InputProps extends TextInputProps {
  label: string;
  icon?: LucideIcon;
  error?: string;
}

export function Input({ label, icon: Icon, error, ...props }: InputProps) {
  return (
    <View className="mb-4">
      <Text className="text-base font-inter-medium text-text-secondary mb-2">{label}</Text>
      <View className={`flex-row items-center bg-white rounded-lg border h-14 px-4 ${error ? 'border-red-500' : 'border-black/10'}`}>
        {Icon && <Icon size={20} className="text-text-secondary mr-3" />}
        <StyledInput
          className="flex-1 text-base font-inter-medium text-text-primary h-full"
          placeholderTextColor="#A89988"
          {...props}
        />
      </View>
      {error && <Text className="text-red-500 text-sm mt-1">{error}</Text>}
    </View>
  );
}
