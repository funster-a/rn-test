import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

interface Props {
  total: number;
  current: number;
}

export const StepIndicator: React.FC<Props> = ({ total, current }) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.step,
            i < current ? styles.completed : styles.inactive,
            i === current - 1 && styles.active,
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  step: {
    height: 4,
    borderRadius: 2,
  },
  active: {
    width: 32,
    backgroundColor: Colors.primary500,
  },
  completed: {
    width: 20,
    backgroundColor: Colors.primary200,
  },
  inactive: {
    width: 20,
    backgroundColor: Colors.borderDefault,
  },
});
