import { View, Text, TouchableOpacity } from 'react-native';

interface SegmentedControlProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({ options, value, onChange }: SegmentedControlProps<T>) {
  return (
    <View className="flex-row bg-white border border-black/10 rounded-lg p-1">
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          onPress={() => onChange(option)}
          className={`flex-1 items-center justify-center h-10 rounded-md ${value === option ? 'bg-beige' : ''}`}
        >
          <Text className={`font-inter-semibold capitalize ${value === option ? 'text-soil-brown' : 'text-text-secondary'}`}>
            {option}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
