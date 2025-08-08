import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="flex justify-center gap-4 mt-4">
      <button
        onClick={() => changeLanguage('en')}
        className="px-4 py-2 bg-gray-200 text-black rounded hover:bg-gray-300 transition"
      >
        English
      </button>
      <button
        onClick={() => changeLanguage('hi')}
        className="px-4 py-2 bg-gray-200 text-black rounded hover:bg-gray-300 transition"
      >
        हिंदी
      </button>
    </div>
  );
};

export default LanguageSwitcher;
