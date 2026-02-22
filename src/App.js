import React, { useState, useEffect } from 'react';
import './App.css';
import PlantList from './components/PlantList';
import SearchBar from './components/SearchBar';
import AddPlantForm from './components/AddPlantForm';

function App() {
  const [plants, setPlants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [outOfStock, setOutOfStock] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch plants from backend on component mount
  useEffect(() => {
    const fetchPlants = async () => {
      try {
        setLoading(true);
        // Simulating backend API call
        // Replace with your actual backend URL
        const response = await fetch('http://localhost:3001/api/plants');
        if (!response.ok) {
          throw new Error('Failed to fetch plants');
        }
        const data = await response.json();
        setPlants(data);
      } catch (err) {
        // Fallback: Use mock data
        console.log('Using mock data:', err.message);
        setPlants([
          { id: 1, name: 'Monstera', price: 25.99, image: '🌿' },
          { id: 2, name: 'Pothos', price: 15.99, image: '🍃' },
          { id: 3, name: 'Snake Plant', price: 20.99, image: '🌱' },
          { id: 4, name: 'Fiddle Leaf Fig', price: 35.99, image: '🌳' },
          { id: 5, name: 'Philodendron', price: 18.99, image: '🌿' },
          { id: 6, name: 'Rubber Plant', price: 28.99, image: '🍃' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchPlants();
  }, []);

  // Filter plants based on search term
  const filteredPlants = plants.filter(plant =>
    plant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle marking plant as out of stock
  const handleToggleOutOfStock = (plantId) => {
    const newOutOfStock = new Set(outOfStock);
    if (newOutOfStock.has(plantId)) {
      newOutOfStock.delete(plantId);
    } else {
      newOutOfStock.add(plantId);
    }
    setOutOfStock(newOutOfStock);
  };

  // Handle adding a new plant
  const handleAddPlant = async (newPlant) => {
    try {
      // Try to post to backend
      const response = await fetch('http://localhost:3001/api/plants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPlant),
      });
      
      if (response.ok) {
        const addedPlant = await response.json();
        setPlants([...plants, addedPlant]);
      } else {
        // Fallback: add locally
        setPlants([...plants, { ...newPlant, id: Math.max(...plants.map(p => p.id), 0) + 1 }]);
      }
    } catch (err) {
      // Fallback: add locally
      console.log('Adding plant locally:', err.message);
      setPlants([...plants, { ...newPlant, id: Math.max(...plants.map(p => p.id), 0) + 1 }]);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🌱 Plant Shop</h1>
        <p>Your favorite online plant store</p>
      </header>

      <main className="app-main">
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <AddPlantForm onAddPlant={handleAddPlant} />

        {loading ? (
          <div className="loading">Loading plants...</div>
        ) : error ? (
          <div className="error">Error: {error}</div>
        ) : (
          <PlantList
            plants={filteredPlants}
            outOfStock={outOfStock}
            onToggleOutOfStock={handleToggleOutOfStock}
          />
        )}
      </main>
    </div>
  );
}

export default App;
