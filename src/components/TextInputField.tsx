import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { Colors } from '../theme/colors';

interface Props extends TextInputProps {
  label: string;
  error?: string;
  containerStyle?: ViewStyle;
}

export const TextInputField: React.FC<Props> = ({
  label,
  error,
  containerStyle,
  editable = true,
  ...rest
}) => {
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? Colors.error
    : focused
    ? Colors.borderFocused
    : Colors.borderDefault;

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          { borderColor },
          !editable && styles.readonly,
        ]}
        placeholderTextColor={Colors.textSecondary}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        editable={editable}
        {...rest}
      />
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.textSecondary,
    marginBottom: 6,
    fontFamily: 'Geologica-Regular',
  },
  input: {
    height: 52,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 15,
    color: Colors.textPrimary,
    fontFamily: 'Geologica-Regular',
  },
  readonly: {
    backgroundColor: '#F0F0F0',
    color: Colors.textSecondary,
  },
  error: {
    marginTop: 4,
    fontSize: 12,
    color: Colors.error,
    fontFamily: 'Geologica-Regular',
  },
});
