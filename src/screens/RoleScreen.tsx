import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors } from '../theme/colors';
import { PrimaryButton } from '../components/PrimaryButton';
import { RoleCard } from '../components/RoleCard';
import { StepIndicator } from '../components/StepIndicator';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { RootStackParamList, UserRole, STORAGE_KEYS } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Props = NativeStackScreenProps<RootStackParamList, 'Role'>;

export const RoleScreen: React.FC<Props> = ({ navigation, route }) => {
  const { t } = useTranslation();
  const { phone } = route.params;
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(false);

  const handleNext = async () => {
    if (!selectedRole) return;
    setLoading(true);
    await AsyncStorage.setItem(STORAGE_KEYS.ROLE, selectedRole);
    setLoading(false);
    navigation.navigate('Otp', { phone, role: selectedRole });
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('role.title')}</Text>
        <LanguageSwitcher />
      </View>

      <View style={styles.stepRow}>
        <StepIndicator total={4} current={1} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.subtitle}>{t('role.subtitle')}</Text>

        <View style={styles.cards}>
          <RoleCard
            role="customer"
            selected={selectedRole === 'customer'}
            onSelect={() => setSelectedRole('customer')}
            title={t('role.customer_title')}
            description={t('role.customer_desc')}
          />
          <RoleCard
            role="carrier"
            selected={selectedRole === 'carrier'}
            onSelect={() => setSelectedRole('carrier')}
            title={t('role.carrier_title')}
            description={t('role.carrier_desc')}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          label={t('common.next')}
          onPress={handleNext}
          disabled={!selectedRole}
          loading={loading}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: 1,
    fontFamily: 'Geologica-SemiBold',
  },
  stepRow: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 24,
    fontFamily: 'Geologica-Regular',
  },
  cards: {
    gap: 14,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    paddingTop: 12,
  },
});
