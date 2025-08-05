import React, { useState } from 'react';
import './HireBus.css';

const HireBus = () => {
  const [formData, setFormData] = useState({
    vehicleType: '',
    busSize: '',
    amenities: [],
    route: '',
    date: ''
  });

  const amenitiesList = ['AC', 'Wi-Fi', 'Recliner Seats', 'Music System', 'Charging Port'];

  const handleAmenityChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      amenities: checked
        ? [...prev.amenities, value]
        : prev.amenities.filter((item) => item !== value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    alert('Your booking has been submitted!');
  };

  return (
    <div className="hire-bus-container">
      <h2>Cab / Bus Hiring Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Select Vehicle:</label>
        <select
          onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
          required
        >
          <option value="">Select</option>
          <option value="Cab">Cab</option>
          <option value="Mini Bus">Mini Bus</option>
          <option value="Full Bus">Full Bus</option>
        </select>

        <label>Bus Size (if applicable):</label>
        <select
          onChange={(e) => setFormData({ ...formData, busSize: e.target.value })}
        >
          <option value="">Select</option>
          <option value="15-Seater">15-Seater</option>
          <option value="25-Seater">25-Seater</option>
          <option value="40-Seater">40-Seater</option>
        </select>

        <label>Amenities:</label>
        {amenitiesList.map((item) => (
          <div key={item}>
            <input
              type="checkbox"
              value={item}
              onChange={handleAmenityChange}
            />
            {item}
          </div>
        ))}

        <label>Route / Destination:</label>
        <input
          type="text"
          placeholder="E.g., Chennai to Bangalore"
          required
          onChange={(e) => setFormData({ ...formData, route: e.target.value })}
        />

        <label>Travel Date:</label>
        <input
          type="date"
          required
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        />

        <button type="submit">Submit Booking</button>
      </form>
    </div>
  );
};

export default HireBus;
