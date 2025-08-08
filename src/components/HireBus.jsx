import React, { useState } from 'react';
import './HireBus.css';
import { useTranslation } from 'react-i18next';

const HireBus = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    type: '',
    size: '',
    amenities: [],
    route: '',
    date: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAmenityChange = (e) => {
    const { value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      amenities: checked
        ? [...prev.amenities, value]
        : prev.amenities.filter((a) => a !== value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', form);
  };

  return (
    <form className="hire-form" onSubmit={handleSubmit}>
      <label>{t('vehicleType')}</label>
      <select name="type" onChange={handleChange} required>
        <option value="">{t("select")}</option>
        <option value="cab">Cab</option>
        <option value="minibus">Mini Bus</option>
        <option value="bus">Full Bus</option>
      </select>

      <label>{t('busSize')}</label>
      <select name="size" onChange={handleChange}>
        <option value="">{t("select")}</option>
        <option value="15">15 Seater</option>
        <option value="25">25 Seater</option>
        <option value="40">40 Seater</option>
      </select>

      <label>{t('amenities')}</label>
      <div>
        <input type="checkbox" value="AC" onChange={handleAmenityChange} /> AC
        <input type="checkbox" value="WiFi" onChange={handleAmenityChange} /> WiFi
        <input type="checkbox" value="Recliner" onChange={handleAmenityChange} /> Recliner
      </div>

      <label>{t('route')}</label>
      <input type="text" name="route" onChange={handleChange} required />

      <label>{t('date')}</label>
      <input type="date" name="date" onChange={handleChange} required />

      <button type="submit">{t('submit')}</button>
    </form>
  );
};

export default HireBus;
