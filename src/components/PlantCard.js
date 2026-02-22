import React from 'react';
import './PlantCard.css';

function PlantCard({ plant, isOutOfStock, onToggleOutOfStock }) {
  return (
    <div className={`plant-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
      <div className="plant-image">{plant.image || '🌿'}</div>
      <h3 className="plant-name">{plant.name}</h3>
      <p className="plant-price">${plant.price.toFixed(2)}</p>
      
      <button
        className={`stock-btn ${isOutOfStock ? 'in-stock' : 'out-of-stock-btn'}`}
        onClick={() => onToggleOutOfStock(plant.id)}
      >
        {isOutOfStock ? '✓ In Stock' : '✕ Out of Stock'}
      </button>

      {isOutOfStock && <div className="stock-overlay">Out of Stock</div>}
    </div>
  );
}

export default PlantCard;
