import React, { useRef, useEffect } from 'react';
import { View, TextInput, StyleSheet, Platform } from 'react-native';
import { Colors } from '../theme/colors';

interface Props {
  value: string[];
  hasError: boolean;
  cellCount?: number;
}

export const OtpInput: React.FC<Props> = ({ value, hasError, cellCount = 4 }) => {
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    // Focus first cell on mount
    setTimeout(() => inputRefs.current[0]?.focus(), 300);
  }, []);

  // This component is display-only; NumPad drives value via parent
  return (
    <View style={styles.row}>
      {Array.from({ length: cellCount }).map((_, i) => {
        const filled = i < value.length;
        const borderColor = hasError
          ? '#E62B05'
          : filled
          ? Colors.borderFocused
          : Colors.borderDefault;

        return (
          <View
            key={i}
            style={[
              styles.cell,
              { borderColor },
              hasError && styles.cellError,
            ]}>
            <TextInput
              ref={ref => { inputRefs.current[i] = ref; }}
              style={styles.cellText}
              value={value[i] || ''}
              editable={false}
              caretHidden
              maxLength={1}
              keyboardType="number-pad"
              showSoftInputOnFocus={false}
            />
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 10,
  },
  cell: {
    width: 48,
    height: 52,
    borderRadius: 10,
    borderWidth: 1.5,
    backgroundColor: Colors.inputBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellError: {
    borderColor: '#E62B05',
  },
  cellText: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.textPrimary,
    textAlign: 'center',
    padding: 0,
    fontFamily: 'Geologica-SemiBold',
    ...Platform.select({ android: { height: 52, lineHeight: 52 } }),
  },
});
