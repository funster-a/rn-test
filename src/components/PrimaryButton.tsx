import React from 'react';
import {
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Colors } from '../theme/colors';
import { Typography } from './Typography';

interface Props {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  variant?: 'primary' | 'outlined';
}

/**
 * Senior Refactor: Standardized PrimaryButton.
 * - Uses Typography for label styling.
 * - simplified styles and logic.
 */
export const PrimaryButton: React.FC<Props> = ({
  label,
  onPress,
  disabled,
  loading,
  style,
  variant = 'primary',
}) => {
  const isDisabled = disabled || loading;
  const isOutlined = variant === 'outlined';

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isOutlined ? styles.outlined : (isDisabled ? styles.disabled : styles.active),
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.85}>
      {loading ? (
        <ActivityIndicator color={isOutlined ? Colors.primary500 : Colors.white} size="small" />
      ) : (
        <Typography 
          variant="body" 
          weight="semibold" 
          color={isOutlined ? Colors.primary500 : Colors.white}
          align="center"
        >
          {label}
        </Typography>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  active: {
    backgroundColor: Colors.primary500,
  },
  disabled: {
    backgroundColor: Colors.primary200,
  },
  outlined: {
    borderWidth: 1.5,
    borderColor: Colors.primary500,
    backgroundColor: 'transparent',
  },
});
