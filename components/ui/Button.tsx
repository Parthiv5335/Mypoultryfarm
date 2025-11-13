import { Text, TouchableOpacity, TouchableOpacityProps, ActivityIndicator } from 'react-native';
import { styled } from 'nativewind';

const StyledButton = styled(TouchableOpacity);
const StyledText = styled(Text);

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: 'primary' | 'secondary';
  isLoading?: boolean;
}

export function Button({ label, variant = 'primary', isLoading = false, ...props }: ButtonProps) {
  const baseClasses = "h-14 justify-center items-center rounded-lg flex-row";
  const variantClasses = {
    primary: "bg-farm-orange",
    secondary: "bg-transparent border border-farm-orange"
  };
  const textVariantClasses = {
    primary: "text-white",
    secondary: "text-farm-orange"
  };

  return (
    <StyledButton className={`${baseClasses} ${variantClasses[variant]}`} disabled={isLoading} {...props}>
      {isLoading ? (
        <ActivityIndicator color={variant === 'primary' ? 'white' : '#F47C00'} />
      ) : (
        <StyledText className={`font-inter-bold text-base ${textVariantClasses[variant]}`}>{label}</StyledText>
      )}
    </StyledButton>
  );
}
