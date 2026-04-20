import React from 'react';
import { View, StyleSheet } from 'react-native';

interface Props {
  totalSteps?: number;
  currentStep: number;
}

export const RegistrationProgressBar: React.FC<Props> = ({ 
  totalSteps = 4, 
  currentStep 
}) => {
  return (
    <View style={styles.progressRow}>
      {Array.from({ length: totalSteps }).map((_, i) => (
        <View 
          key={i} 
          style={[styles.progressBar, i < currentStep ? styles.progressActive : styles.progressInactive]} 
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  progressRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginTop: 24,
    marginBottom: 24,
  },
  progressBar: {
    flex: 1,
    height: 4,
    borderRadius: 100,
  },
  progressActive: {
    backgroundColor: '#05C0E6',
  },
  progressInactive: {
    backgroundColor: '#C9CACC',
  },
});
