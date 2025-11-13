import React from 'react';
import { Text, View } from 'react-native';
import { DateTimePickerEvent } from '@react-native-community/datetimepicker';

interface DatePickerProps {
  value: Date;
  show: boolean;
  onChange: (event: DateTimePickerEvent, date?: Date) => void;
}

// Web fallback for the date picker. It doesn't show a picker UI.
export function DatePicker({ show }: DatePickerProps) {
  if (!show) {
    return null;
  }
  
  return (
    <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'white', padding: 20, alignItems: 'center' }}>
      <Text>Date Picker is not available in web preview.</Text>
      <Text>Please select a date on a mobile device.</Text>
    </View>
  );
}
