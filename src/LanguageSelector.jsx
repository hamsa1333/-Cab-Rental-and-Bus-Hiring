// src/LanguageSelector.jsx

import React from 'react';
import { useTranslation } from 'react-i18next';

function LanguageSelector() {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="button-wrapper">
      <button className="language-button" onClick={() => changeLanguage('en')}>
        English
      </button>
      <button className="language-button" onClick={() => changeLanguage('fr')}>
        Français
      </button>
      <button className="px-4 py-2 bg-blue-500 text-white rounded">
  English
</button>
    </div>
  );
}

export default LanguageSelector;
