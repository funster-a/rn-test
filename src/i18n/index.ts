import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ru from './ru.json';
import en from './en.json';
import { STORAGE_KEYS } from '../types';

const initI18n = async () => {
  let savedLanguage = 'ru';
  try {
    const lang = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
    if (lang === 'en' || lang === 'ru') {
      savedLanguage = lang;
    }
  } catch {
  }

  await i18n.use(initReactI18next).init({
    compatibilityJSON: 'v4',
    resources: {
      ru: { translation: ru },
      en: { translation: en },
    },
    lng: savedLanguage,
    fallbackLng: 'ru',
    interpolation: { escapeValue: false },
  });
};

initI18n();

export default i18n;
