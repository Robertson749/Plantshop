import React from 'react';
import PlantCard from './PlantCard';
import './PlantList.css';

function PlantList({ plants, outOfStock, onToggleOutOfStock }) {
  if (plants.length === 0) {
    return (
      <div className="no-plants">
        <p>No plants found. Try a different search!</p>
      </div>
    );
  }

  return (
    <div className="plant-list">
      {plants.map((plant) => (
        <PlantCard
          key={plant.id}
          plant={plant}
          isOutOfStock={outOfStock.has(plant.id)}
          onToggleOutOfStock={onToggleOutOfStock}
        />
      ))}
    </div>
  );
}

export default PlantList;
