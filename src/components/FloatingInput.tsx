import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps, Image } from 'react-native';

interface FloatingInputProps extends TextInputProps {
  label: string;
  required?: boolean;
  rightAccessor?: React.ReactNode;
  noBorder?: boolean;
}

export const FloatingInput: React.FC<FloatingInputProps> = ({ 
  label, 
  required, 
  rightAccessor,
  noBorder,
  value, 
  onFocus, 
  onBlur, 
  ...props 
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const active = isFocused || (value && value.length > 0);

  return (
    <View style={[
      styles.container, 
      noBorder && !isFocused && { borderWidth: 0 },
      isFocused && styles.focused
    ]}>
      {active && (
        <View style={styles.floatingLabelContainer}>
          <Text style={styles.floatingLabelText}>{label}</Text>
          {required && (
            <Image source={require('../assets/icons/Vector.png')} style={styles.asteriskIcon} />
          )}
        </View>
      )}
      
      {!active && (
        <View style={styles.placeholderLabelContainer} pointerEvents="none">
          <Text style={styles.placeholderLabelText}>{label}</Text>
          {required && (
            <Image source={require('../assets/icons/Vector.png')} style={styles.asteriskIconPlaceholder} />
          )}
        </View>
      )}

      <TextInput
        {...props}
        value={value}
        style={[styles.input, active && styles.inputActive]}
        onFocus={(e) => {
          setIsFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          onBlur?.(e);
        }}
      />
      {rightAccessor && (
        <View style={styles.rightAccessor}>
          {rightAccessor}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  focused: {
    borderColor: '#05C0E6',
  },
  placeholderLabelContainer: {
    position: 'absolute',
    left: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  placeholderLabelText: {
    fontFamily: 'Geologica-Light',
    fontWeight: '300',
    fontSize: 16,
    lineHeight: 19.2,
    color: '#787884',
  },
  floatingLabelContainer: {
    position: 'absolute',
    top: 8,
    left: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  floatingLabelText: {
    fontFamily: 'Geologica-Light',
    fontWeight: '300',
    fontSize: 12,
    lineHeight: 14.4,
    color: '#787884',
  },
  asteriskIcon: {
    width: 6,
    height: 6,
    marginLeft: 2,
    marginTop: 2,
    resizeMode: 'contain',
  },
  asteriskIconPlaceholder: {
    width: 6,
    height: 6,
    marginLeft: 4,
    marginTop: 4,
    resizeMode: 'contain',
  },
  input: {
    flex: 1,
    fontFamily: 'Geologica-Light',
    fontWeight: '300',
    fontSize: 16,
    color: '#1B1631',
    padding: 0,
    marginTop: 0,
  },
  inputActive: {
    marginTop: 18,
  },
  rightAccessor: {
    marginLeft: 8,
    height: '100%',
    justifyContent: 'center',
  }
});
