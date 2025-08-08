import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      welcome: "Welcome to Cab Booking App",
      bookNow: "Book Now",
      selectLanguage: "Select Language",
    },
  },
  hi: {
    translation: {
      welcome: "कैब बुकिंग ऐप में आपका स्वागत है",
      bookNow: "अभी बुक करें",
      selectLanguage: "भाषा चुनें",
    },
  },
  ta: {
    translation: {
      welcome: "கேப் பதிவு செயலிக்கு வரவேற்கிறோம்",
      bookNow: "இப்போதே பதிவு செய்க",
      selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
