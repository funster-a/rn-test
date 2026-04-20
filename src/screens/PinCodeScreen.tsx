import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { Typography } from '../components/Typography';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'PinCode'>;

const { width } = Dimensions.get('window');

/**
 * Senior Refactor: PinCodeScreen.
 * - Uses AuthContext to manage session unlocking.
 * - Utilizes Typography for consistent styling.
 * - Implements dynamic button states (FaceID vs Delete).
 */
export const PinCodeScreen: React.FC<Props> = () => {
  const { unlockSession, logout } = useAuth();
  const [pin, setPin] = useState('');
  const [isError, setIsError] = useState(false);

  // Verification PIN
  const CORRECT_PIN = '1234';

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === CORRECT_PIN) {
        // Senior Refactor: Simply unlock the session, AppNavigator handles the rest
        unlockSession();
      } else {
        setIsError(true);
        setTimeout(() => {
          setPin('');
          setIsError(false);
        }, 500);
      }
    }
  }, [pin, unlockSession]);

  const handlePress = (digit: string) => {
    if (pin.length < 4) {
      setPin(prev => prev + digit);
    }
  };

  const handleDelete = () => setPin(prev => prev.slice(0, -1));
  const handleExit = () => logout(); // Resetting auth state on exit

  const renderBackActionBtn = () => {
    const isEmpty = pin.length === 0;
    return (
      <TouchableOpacity 
        style={styles.numpadBtn} 
        onPress={isEmpty ? undefined : handleDelete}
        activeOpacity={0.7}
      >
        <Image 
          source={isEmpty ? require('../assets/icons/faceid.png') : require('../assets/icons/delete.png')} 
          style={styles.actionIcon} 
        />
      </TouchableOpacity>
    );
  };

  const NumberBtn = ({ num }: { num: string }) => (
    <TouchableOpacity style={styles.numpadBtn} onPress={() => handlePress(num)} activeOpacity={0.7}>
      <Typography variant="h1" weight="regular" color="#1B1631">
        {num}
      </Typography>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Typography variant="h2" weight="bold" color="#1B1631" align="center">
          Введите PIN-код
        </Typography>
      </View>

      <View style={styles.indicatorContainer}>
        {[1, 2, 3, 4].map(idx => (
          <View 
            key={idx} 
            style={[
              styles.dot, 
              idx <= pin.length && styles.dotActive,
              isError && styles.dotError
            ]} 
          />
        ))}
      </View>

      <View style={styles.numpadContainer}>
        {[
          ['1', '2', '3'],
          ['4', '5', '6'],
          ['7', '8', '9'],
        ].map((row, i) => (
          <View key={i} style={styles.numpadRow}>
            {row.map(num => <NumberBtn key={num} num={num} />)}
          </View>
        ))}
        <View style={styles.numpadRow}>
          <TouchableOpacity style={styles.numpadBtn} onPress={handleExit}>
            <Typography variant="body" weight="light" color="#1B1631">
              Выйти
            </Typography>
          </TouchableOpacity>
          <NumberBtn num="0" />
          {renderBackActionBtn()}
        </View>
      </View>

      <TouchableOpacity style={styles.forgotBtn} activeOpacity={0.8}>
        <Typography variant="body" weight="light" color="#1B1631" align="center">
          Забыли PIN-код?
        </Typography>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F4F5F4',
    alignItems: 'center',
    paddingTop: 60,
  },
  header: {
    marginBottom: 0,
  },
  indicatorContainer: {
    flexDirection: 'row',
    gap: 24,
    marginTop: 100,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#D1D3D1',
  },
  dotActive: {
    backgroundColor: '#05C0E6',
  },
  dotError: {
    backgroundColor: '#FF4B6F',
  },
  numpadContainer: {
    width: width * 0.8,
    gap: 24,
    marginTop: 100,
  },
  numpadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  numpadBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIcon: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
    tintColor: '#1B1631',
  },
  forgotBtn: {
    width: width - 32,
    marginTop: 'auto',
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#C9CACC',
    borderRadius: 16,
    paddingVertical: 12,
  },
});
