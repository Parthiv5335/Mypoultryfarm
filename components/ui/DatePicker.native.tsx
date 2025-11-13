import React from 'react';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';

interface DatePickerProps {
  value: Date;
  show: boolean;
  onChange: (event: DateTimePickerEvent, date?: Date) => void;
}

export function DatePicker({ value, show, onChange }: DatePickerProps) {
  if (!show) {
    return null;
  }

  return (
    <DateTimePicker
      testID="dateTimePicker"
      value={value}
      mode="date"
      display="spinner"
      onChange={onChange}
    />
  );
}
