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
import { useAuth } from '../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'CreatePassword'>;

/**
 * Senior Refactor: CreatePasswordScreen.
 * - Integrates AuthContext for session management.
 * - Fixes the PIN bug: After registration, the session is initially unlocked.
 * - Uses Typography and centralized Colors.
 */
export const CreatePasswordScreen: React.FC<Props> = ({ navigation, route }) => {
  const { login } = useAuth();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Requirements checks
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-ZА-ЯЁ]/.test(password); 
  const hasLowercase = /[a-zа-яё]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(password);
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const isFilled = hasMinLength && hasUppercase && hasLowercase && hasNumber && hasSpecialChar && passwordsMatch;

  const handleNext = async () => {
    try {
      const draftStr = await AsyncStorage.getItem(STORAGE_KEYS.DRAFT);
      const draft = draftStr ? JSON.parse(draftStr) : {};
      
      const profileData = {
        fullName: `${draft.firstName || ''} ${draft.lastName || ''}`.trim() || 'User',
        companyName: draft.company || 'Transline',
        birthDate: new Date(),
        citizenship: '',
        phone: route.params?.phone || '',
        iin: '',
        idSeriesNumber: '',
        idIssueDate: new Date(),
        idIssuedBy: '',
        role: route.params?.role || 'customer' as any,
        password,
      };
      
      // Senior Fix: login() marks the session as Unlocked for this first entry.
      // AppNavigator will now show MainTabs instead of PinCode.
      await login(profileData);
    } catch (e) {
      console.error('Registration failed', e);
    }
  };

  const handleBackPress = () => navigation.goBack();
  const handleClosePress = () => navigation.reset({ index: 0, routes: [{ name: 'Phone' }] });

  const RequirementCriteria = ({ label, isMet }: { label: string, isMet: boolean }) => (
    <View style={styles.reqRow}>
      <Image 
        source={isMet ? require('../assets/icons/check1.png') : require('../assets/icons/check2.png')} 
        style={styles.reqIcon}
      />
      <Typography variant="caption" color={isMet ? '#1B1631' : '#787884'}>
        {label}
      </Typography>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <RegistrationHeader onBackPress={handleBackPress} onClosePress={handleClosePress} />
      <RegistrationProgressBar currentStep={4} totalSteps={4} />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Typography variant="h2" weight="bold" style={{ marginBottom: 4 }}>
          Пароль
        </Typography>
        <Typography variant="body" weight="light" color="#787884" style={{ marginBottom: 24 }}>
          Установите пароль для входа
        </Typography>

        <View style={styles.inputWrapper}>
          <FloatingInput
            label="Пароль"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            noBorder
            rightAccessor={
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Image source={require('../assets/icons/eye-closed.png')} style={styles.eyeIcon} />
              </TouchableOpacity>
            }
          />
          <FloatingInput
            label="Повтор пароля"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirm}
            noBorder
            rightAccessor={
              <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                <Image source={require('../assets/icons/eye-closed.png')} style={styles.eyeIcon} />
              </TouchableOpacity>
            }
          />
        </View>

        <Typography variant="caption" weight="medium" style={{ marginBottom: 12 }}>
          Требование к паролю
        </Typography>
        <View style={styles.reqContainer}>
          <RequirementCriteria label="Минимальная длина: 8 символов" isMet={hasMinLength} />
          <RequirementCriteria label="Минимум 1 заглавная буква (A-Z)" isMet={hasUppercase} />
          <RequirementCriteria label="Минимум 1 строчная буква (a-z)" isMet={hasLowercase} />
          <RequirementCriteria label="Минимум 1 цифра (0-9)" isMet={hasNumber} />
          <RequirementCriteria label={"Минимум 1 специальный символ\n(!@#$%^&* и т.п.)"} isMet={hasSpecialChar} />
        </View>

        <TouchableOpacity 
          style={[styles.actionBtn, isFilled ? styles.actionActiveBtn : styles.actionInactiveBtn]}
          disabled={!isFilled}
          onPress={handleNext}
        >
          <Typography variant="body" weight="semibold" color="#FFFFFF">
            Готово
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
  inputWrapper: {
    gap: 16,
    marginBottom: 24,
  },
  eyeIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  reqContainer: {
    gap: 8,
  },
  reqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  reqIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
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
