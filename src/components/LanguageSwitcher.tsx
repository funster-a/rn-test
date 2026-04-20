import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';
import i18n from '../i18n';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../types';

export const LanguageSwitcher: React.FC = () => {
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'ru';

  const switchLang = async (lang: 'ru' | 'en') => {
    await i18n.changeLanguage(lang);
    await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => switchLang('ru')}
        style={[styles.btn, currentLang === 'ru' && styles.active]}>
        <Text style={[styles.text, currentLang === 'ru' && styles.activeText]}>
          RU
        </Text>
      </TouchableOpacity>
      <View style={styles.divider} />
      <TouchableOpacity
        onPress={() => switchLang('en')}
        style={[styles.btn, currentLang === 'en' && styles.active]}>
        <Text style={[styles.text, currentLang === 'en' && styles.activeText]}>
          EN
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#EFEFEF',
    borderRadius: 8,
    overflow: 'hidden',
    alignItems: 'center',
  },
  btn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 7,
  },
  active: {
    backgroundColor: Colors.primary500,
  },
  text: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    fontFamily: 'Geologica-SemiBold',
  },
  activeText: {
    color: Colors.white,
  },
  divider: {
    width: 1,
    height: 16,
    backgroundColor: Colors.borderDefault,
  },
});
