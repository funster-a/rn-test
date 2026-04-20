import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors } from '../theme/colors';
import { OtpInput } from '../components/OtpInput';
import { NumPad } from '../components/NumPad';
import { useTimer } from '../hooks/useTimer';
import { RegistrationHeader } from '../components/RegistrationHeader';
import { RegistrationProgressBar } from '../components/RegistrationProgressBar';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Otp'>;

const formatPhoneWithMask = (digits: string[]) => {
  let res = '+7';
  if (digits.length > 0) res += ' ' + digits.slice(0, 3).join('');
  if (digits.length > 3) res += ' ' + digits.slice(3, 6).join('');
  if (digits.length > 6) res += ' ' + digits.slice(6, 8).join('');
  if (digits.length > 8) res += ' ' + digits.slice(8, 10).join('');
  return res;
};

export const OtpScreen: React.FC<Props> = ({ navigation, route }) => {
  const { role } = route.params; 
  const initialPhoneStr = (route.params?.phone || '').replace(/\D/g, '').slice(-10);
  const initialDigits = initialPhoneStr ? initialPhoneStr.split('') : [];

  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phoneDigits, setPhoneDigits] = useState<string[]>(initialDigits);
  const [otpDigits, setOtpDigits] = useState<string[]>([]);
  const [hasError, setHasError] = useState(false);
  const [verifying, setVerifying] = useState(false);
  
  const { formatted, isRunning, restart } = useTimer(30);   

  const handleKey = useCallback(
    async (key: string) => {
      if (verifying) return;
      
      if (step === 'phone') {
        if (key === '⌫') {
          setPhoneDigits(prev => prev.slice(0, -1));
          return;
        }
        if (phoneDigits.length >= 10) return;
        setPhoneDigits(prev => [...prev, key]);
      } else {
        setHasError(false);
        if (key === '⌫') {
          setOtpDigits(prev => prev.slice(0, -1));
          return;
        }
        if (otpDigits.length >= 4) return;
        
        const newDigits = [...otpDigits, key];
        setOtpDigits(newDigits);

        if (newDigits.length === 4) {
          setVerifying(true);
          await new Promise(r => setTimeout(r, 500));
          setVerifying(false);

          if (newDigits.join('') === '1234') { 
            navigation.navigate('Registration', { phone: formatPhoneWithMask(phoneDigits), role });
          } else {
            setHasError(true);
          }
        }
      }
    },
    [step, phoneDigits, otpDigits, verifying, navigation, role],
  );

  const handleActionClick = () => {
    if (step === 'phone') {
      if (phoneDigits.length === 10) {
        setStep('otp');
        setOtpDigits([]);
        setHasError(false);
        restart(30);
      }
    } else {
      if (!isRunning) {
        setOtpDigits([]);
        setHasError(false);
        restart(30);
      }
    }
  };

  const handleBackPress = () => {
    if (step === 'otp') {
      setStep('phone');
    } else {
      navigation.goBack();
    }
  };

  const handleClosePress = () => {
    navigation.reset({ index: 0, routes: [{ name: 'Phone' }] });
  };


  const renderContent = () => {
    if (step === 'phone') {
      return (
        <View style={styles.contentSection}>
          <Text style={styles.title}>Подтверждение номера телефона</Text>
          <Text style={styles.subtitlePhone}>Введите номер телефона для получения SMS с кодом</Text>

          <View style={styles.phoneInputBox}>
            <Text style={styles.phonePlaceholder}>Номер телефона</Text>
            <Text style={styles.phoneText}>{phoneDigits.length > 0 ? formatPhoneWithMask(phoneDigits) : '+7 '}</Text>
          </View>
        </View>
      );
    } else {
      return (
        <View style={styles.contentSection}>
          <Text style={styles.title}>Подтверждение номера телефона</Text>
          <Text style={styles.subtitleOtp}>
            Введите код из SMS, отправленный на номер {formatPhoneWithMask(phoneDigits)}
          </Text>

          <View style={styles.otpWrapper}>
            {verifying ? (
              <ActivityIndicator color="#05C0E6" size="large" />
            ) : (
              <OtpInput value={otpDigits} hasError={hasError} cellCount={4} />
            )}
            {hasError && (
              <Text style={styles.errorText}>код не верный, либо истек</Text>
            )}
          </View>
        </View>
      );
    }
  };

  const getButtonProps = () => {
    if (step === 'phone') {
      const isFilled = phoneDigits.length === 10;
      return {
        label: 'Отправить код',
        style: [styles.actionBtn, isFilled ? styles.actionActivePhone : styles.actionInactivePhone],
        textStyle: styles.actionBtnTextPrimary,
        disabled: !isFilled,
      };
    } else {
      if (isRunning) {
        return {
          label: `Отправить код повторно через ${formatted}`,
          style: [styles.actionBtn, styles.actionInactiveOtp],
          textStyle: styles.actionBtnTextInactiveOtp,
          disabled: true,
        };
      } else {
        return {
          label: 'Отправить код повторно',
          style: [styles.actionBtn, styles.actionActiveOtp],
          textStyle: styles.actionBtnTextActiveOtp,
          disabled: false,
        };
      }
    }
  };

  const btnProps = getButtonProps();

  return (
    <SafeAreaView style={styles.safe}>
      <RegistrationHeader 
        onBackPress={handleBackPress}
        onClosePress={handleClosePress}
      />
      <RegistrationProgressBar currentStep={step === 'phone' ? 1 : 2} totalSteps={4} />
      
      {renderContent()}

      <View style={styles.bottomFixed}>
        <TouchableOpacity 
          style={btnProps.style}
          disabled={btnProps.disabled}
          onPress={handleActionClick}
        >
          <Text style={btnProps.textStyle}>{btnProps.label}</Text>
        </TouchableOpacity>
        <NumPad onPress={handleKey} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F5F4' },
  contentSection: {
    paddingHorizontal: 16,
    flex: 1,
  },
  title: {
    fontFamily: 'Geologica-Bold',
    fontWeight: '700',
    fontSize: 24,
    lineHeight: 28.8,
    color: '#1B1631',
    marginBottom: 4,
  },
  subtitlePhone: {
    fontFamily: 'Geologica-Light',
    fontWeight: '300',
    fontSize: 16,
    lineHeight: 24,
    color: '#787884',
    marginBottom: 24,
  },
  subtitleOtp: {
    fontFamily: 'Geologica-Regular',
    fontSize: 14,
    lineHeight: 24,
    color: '#787884',
    marginBottom: 32,
  },
  phoneInputBox: {
    height: 56,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  phonePlaceholder: {
    fontFamily: 'Geologica-Light',
    fontWeight: '300',
    fontSize: 12,
    color: '#787884',
    lineHeight: 16.8,
  },
  phoneText: {
    fontFamily: 'Geologica-Regular',
    fontSize: 16,
    color: '#252525',
    marginTop: 2,
  },
  otpWrapper: {
    minHeight: 80,
    justifyContent: 'flex-start',
  },
  errorText: {
    fontFamily: 'Geologica-Medium',
    fontWeight: '500',
    fontSize: 14,
    lineHeight: 16.8,
    color: '#E62B05',
    marginTop: 8,
  },
  bottomFixed: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  actionBtn: {
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  actionInactivePhone: {
    backgroundColor: '#9DE8F7',
  },
  actionActivePhone: {
    backgroundColor: '#05C0E6',
  },
  actionBtnTextPrimary: {
    fontFamily: 'Geologica-SemiBold',
    fontWeight: '600',
    fontSize: 16,
    color: '#FFFFFF',
  },
  actionInactiveOtp: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#C9CACC',
  },
  actionActiveOtp: {
    backgroundColor: 'transparent',
    borderColor: '#C9CACC',
    borderWidth: 1,
  },
  actionBtnTextInactiveOtp: {
    fontFamily: 'Geologica-SemiBold',
    fontWeight: '400',
    fontSize: 14,
    color: '#C9CACC',
  },
  actionBtnTextActiveOtp: {
    fontFamily: 'Geologica-SemiBold',
    fontWeight: '300',
    fontSize: 16,
    color: '#1B1631',
  }
});
