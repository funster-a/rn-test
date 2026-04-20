import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FloatingInput } from '../components/FloatingInput';
import { RegistrationHeader } from '../components/RegistrationHeader';
import { RegistrationProgressBar } from '../components/RegistrationProgressBar';
import { Typography } from '../components/Typography';
import { RootStackParamList, STORAGE_KEYS } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Registration'>;

/**
 * Senior Refactor: RegistrationScreen.
 * - Uses Typography for consistent styles.
 * - Cleaned up style definitions.
 */
export const RegistrationScreen: React.FC<Props> = ({ navigation }) => {
  const [company, setCompany] = useState('');
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');

  const isValidEmail = (email: string) => /\S+@\S+\.\S+/.test(email);
  const isFilled = company.length > 0 && lastName.length > 0 && firstName.length > 0 && isValidEmail(email);

  const handleNext = async () => {
    try {
      const draftData = { company, lastName, firstName, email };
      await AsyncStorage.setItem(STORAGE_KEYS.DRAFT, JSON.stringify(draftData));
      navigation.navigate('CreatePassword' as never); 
    } catch (e) {
      console.error('Draft save failed', e);
    }
  };

  const handleBackPress = () => navigation.goBack();
  const handleClosePress = () => navigation.reset({ index: 0, routes: [{ name: 'Phone' }] });

  return (
    <SafeAreaView style={styles.safe}>
      <RegistrationHeader onBackPress={handleBackPress} onClosePress={handleClosePress} />
      <RegistrationProgressBar currentStep={3} totalSteps={4} />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Typography variant="h2" weight="bold" style={{ marginBottom: 4 }}>
          Данные пользователя
        </Typography>
        <Typography variant="body" weight="light" color="#787884" style={{ marginBottom: 24 }}>
          Заполните ваши личные данные
        </Typography>

        <View style={styles.formGap}>
          <FloatingInput label="Наименование компании" required value={company} onChangeText={setCompany} />
          <FloatingInput label="Фамилия" required value={lastName} onChangeText={setLastName} />
          <FloatingInput label="Имя" required value={firstName} onChangeText={setFirstName} />
          <FloatingInput 
            label="E-mail" 
            required 
            value={email} 
            onChangeText={setEmail} 
            keyboardType="email-address" 
            autoCapitalize="none" 
          />
        </View>

        <TouchableOpacity 
          style={[styles.actionBtn, isFilled ? styles.actionActiveBtn : styles.actionInactiveBtn]}
          disabled={!isFilled}
          onPress={handleNext}
        >
          <Typography variant="body" weight="semibold" color="#FFFFFF">
            Продолжить
          </Typography>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F5F4' },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    flexGrow: 1,
  },
  formGap: {
    gap: 16,
  },
  actionBtn: {
    height: 52,
    marginTop: 24,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionInactiveBtn: {
    backgroundColor: Colors.primary200,
  },
  actionActiveBtn: {
    backgroundColor: Colors.primary500,
  },
});
