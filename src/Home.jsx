import React from 'react';
import { useTranslation } from 'react-i18next'; // 🔹 Add this at the top

function Home() {
  const { t } = useTranslation(); // 🔹 Initialize the hook

  return (
    <div>
      <h1>{t('welcome')}</h1>  {/* Use the t() function to translate text */}
    </div>
  );
}

export default Home;
