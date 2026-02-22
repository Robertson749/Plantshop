import React, { useState } from 'react';
import './AddPlantForm.css';

function AddPlantForm({ onAddPlant }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '🌿',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'price' ? parseFloat(value) || '' : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.price) {
      alert('Please fill in all fields');
      return;
    }

    onAddPlant(formData);
    
    setFormData({
      name: '',
      price: '',
      image: '🌿',
    });
    setShowForm(false);
  };

  return (
    <div className="add-plant-form">
      {!showForm ? (
        <button
          className="toggle-form-btn"
          onClick={() => setShowForm(true)}
        >
          + Add New Plant
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="name">Plant Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter plant name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price:</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              step="0.01"
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Plant Emoji:</label>
            <input
              type="text"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Enter emoji"
              maxLength="2"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">Add Plant</button>
            <button
              type="button"
              className="cancel-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default AddPlantForm;
