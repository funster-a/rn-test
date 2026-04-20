import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaskedTextInput } from 'react-native-mask-text';
import { useTranslation } from 'react-i18next';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors } from '../theme/colors';
import { PrimaryButton } from '../components/PrimaryButton';
import { Typography } from '../components/Typography';
import { RootStackParamList } from '../types';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Phone'>;

/**
 * Senior Refactor: PhoneScreen.
 * - Integrates AuthContext for login logic.
 * - Uses Typography for all text elements to maintain consistency.
 * - Implements mock authentication using AuthContext.login().
 */
export const PhoneScreen: React.FC<Props> = ({ navigation }) => {
  const { t } = useTranslation();
  const { login } = useAuth();
  
  const [phone, setPhone] = useState('');
  const [rawPhone, setRawPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [phoneFocused, setPhoneFocused] = useState(false);
  const [passFocused, setPassFocused] = useState(false);

  const isValid = rawPhone.replace(/\D/g, '').length === 10 && password.length > 0 && agreed;

  const handleLogin = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    
    // Mock authentication check
    if (rawPhone === '9999999999' && password === '123456') { 
      const mockProfile: import('../types').StoredProfile = {
        role: 'customer',
        fullName: 'Иван Иванов',
        companyName: 'Transline Demo',
        birthDate: new Date(),
        citizenship: 'Казахстан',
        phone: phone,
        iin: '010101501234',
        idSeriesNumber: '041234567',
        idIssueDate: new Date(),
        idIssuedBy: 'МВД РК',
      };
      
      // Senior Refactor: Use global login state. AppNavigator handles the transition.
      await login(mockProfile);
    } else {
      Alert.alert('Ошибка', 'Неверный логин или пароль. (Демо: 999 999 99 99 / 123456)');
    }
  };

  const handleRegister = () => navigation.navigate('Otp', { phone, role: 'customer' });

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        
        <View style={styles.header}>
          <Image source={require('../assets/icons/profile.png')} style={styles.logoImage} />
        </View>

        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Typography variant="h2" weight="semibold" style={styles.title}>
            {t('phone.title')}
          </Typography>
          <Typography variant="body" weight="light" color="#454545" style={styles.subtitle}>
            {t('phone.subtitle')}
          </Typography>

          <View style={styles.inputWrapper}>
            {/* Phone Input */}
            <View style={[styles.phoneInputContainer, phoneFocused && styles.inputFocused]}>
              <TouchableOpacity style={styles.countrySelect}>
                <Image source={require('../assets/icons/KZ.png')}/>
                <Typography variant="body" style={styles.countryCode}>+7</Typography>
                <Image source={require('../assets/icons/chevron-down.png')}/>
              </TouchableOpacity>
              <MaskedTextInput
                mask="(999) 999-99-99"
                onChangeText={(masked, raw) => {
                  setPhone('+7 ' + masked);
                  setRawPhone(raw);
                }}
                value={phone.replace('+7 ', '')}
                style={styles.textInput}
                keyboardType="phone-pad"
                placeholder="(000) 000-00-00"
                placeholderTextColor="#787884"
                onFocus={() => setPhoneFocused(true)}
                onBlur={() => setPhoneFocused(false)}
              />
            </View>

            {/* Password Input */}
            <View style={[styles.passwordInputContainer, passFocused && styles.inputFocused]}>
              <TextInput
                style={styles.textInput}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                placeholder="Пароль"
                placeholderTextColor="#787884"
                onFocus={() => setPassFocused(true)}
                onBlur={() => setPassFocused(false)}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIconContainer}>
                <Image 
                  source={require('../assets/icons/eye-closed.png')}
                  style={styles.eyeIcon}
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.checkboxRow} onPress={() => setAgreed(!agreed)} activeOpacity={0.8}>
            <View style={[styles.checkbox, agreed && styles.checkboxActive]}>
              {agreed && <Typography variant="tiny" color="#FFF" weight="bold">✓</Typography>}
            </View>
            <Typography variant="caption" weight="medium" color="#454545" style={{ flex: 1 }}>
              Согласен с <Typography variant="caption" weight="light" style={styles.privacyLink}>политикой конфиденциальности</Typography>
            </Typography>
          </TouchableOpacity>

          <PrimaryButton
            label="Войти"
            onPress={handleLogin}
            disabled={!isValid}
            loading={loading}
            style={{ marginTop: 24 }}
          />
          
          <TouchableOpacity onPress={handleRegister} style={styles.registerLink}>
            <Typography variant="body" weight="light" color="#454545">
              Нет аккаунта? <Typography variant="body" weight="light" color="#05C0E6">Зарегистрируйтесь</Typography>
            </Typography>
          </TouchableOpacity>

          <View style={styles.bottomSection}>
            <TouchableOpacity style={{ marginBottom: 16 }}>
              <Typography variant="body" weight="light" color="#05C0E6" align="center">
                Забыли пароль?
              </Typography>
            </TouchableOpacity>
            <View style={styles.supportBox}>
              <Typography variant="body" weight="light" color="#787884" align="center">
                Появились вопросы?
              </Typography>
              <Typography variant="body" weight="bold" color="#252525" align="center">
                телефон поддержки: +7 (999) 999-99-99
              </Typography>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  flex: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 10,
  },
  logoImage: {
    width: 72,
    height: 72,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  title: {
    textTransform: 'uppercase',
    color: '#252525',
    marginBottom: 12,
  },
  subtitle: {
    marginBottom: 20,
  },
  inputWrapper: {
    paddingTop: 20,
    paddingBottom: 20,
    gap: 16,
    borderTopWidth: 1,
    borderColor: '#D9D9D9',
    borderStyle: 'dashed',
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderRadius: 16,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  passwordInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderRadius: 16,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: 12
  },
  inputFocused: {
    borderColor: '#05C0E6',
  },
  countrySelect: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: '100%',
  },
  countryCode: {
    marginLeft: 4,
    marginRight: 4
  },
  textInput: {
    flex: 1,
    fontSize: 17,
    color: Colors.textPrimary,
    fontFamily: 'Geologica-Regular',
    padding: 0,
  },
  eyeIconContainer: {
    height: '100%',
    justifyContent: 'center',
  },
  eyeIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkboxActive: {
    backgroundColor: '#05C0E6',
    borderColor: '#05C0E6',
  },
  privacyLink: {
    textDecorationLine: 'underline',
  },
  registerLink: {
    alignItems: 'center',
    marginTop: 16,
  },
  bottomSection: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingTop: 40,
  },
  supportBox: {
    alignItems: 'center',
  },
});
