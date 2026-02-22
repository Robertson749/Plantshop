# Plant Shop Application

A React-based plant shop application with backend integration, featuring data fetching, search functionality, and out-of-stock marking.

## Features

✅ **Data Fetching**: Uses `useEffect` hook to fetch plants from the backend on component mount
✅ **Out of Stock Toggle**: Mark plants as out of stock with non-persisting state management  
✅ **Search Functionality**: Filter plants by name using the JavaScript `includes()` method
✅ **Add Plants**: Add new plants to the shop using a form with `onSubmit` event handling
✅ **Responsive Design**: Clean, modern UI with hover effects and animations
✅ **Error Handling**: Graceful fallback to mock data if backend is unavailable

## Project Structure

```
Plantshop/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── PlantCard.js          # Individual plant display card
│   │   ├── PlantCard.css
│   │   ├── PlantList.js          # Grid of all plants
│   │   ├── PlantList.css
│   │   ├── SearchBar.js          # Search functionality
│   │   ├── SearchBar.css
│   │   ├── AddPlantForm.js       # Form to add new plants
│   │   └── AddPlantForm.css
│   ├── App.js                    # Main app component with state management
│   ├── App.css
│   ├── index.js
│   └── index.css
├── server.js                      # Express backend (optional)
├── package.json
└── README.md

```

## Installation

1. Navigate to the project directory:
```bash
cd Plantshop
```

2. Install dependencies:
```bash
npm install
```

3. Install backend dependencies (optional, if using Express server):
```bash
npm install express cors
```

## Running the Application

### Option 1: React App Only (with Mock Data)

```bash
npm start
```

The app will open at `http://localhost:3000` and use mock plant data.

### Option 2: With Backend Server

In one terminal, start the backend:
```bash
node server.js
```

In another terminal, start the React app:
```bash
npm start
```

The app will fetch data from `http://localhost:3001/api/plants`.

## Key Implementation Details

### Data Fetching (`useEffect` Hook)
```javascript
useEffect(() => {
  const fetchPlants = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/plants');
      const data = await response.json();
      setPlants(data);
    } catch (err) {
      // Fallback to mock data
      setPlants([...mockPlants]);
    }
  };
  fetchPlants();
}, []);
```

### Search Functionality (using `includes()`)
```javascript
const filteredPlants = plants.filter(plant =>
  plant.name.toLowerCase().includes(searchTerm.toLowerCase())
);
```

### Out of Stock Toggle (Non-Persisting)
```javascript
const handleToggleOutOfStock = (plantId) => {
  const newOutOfStock = new Set(outOfStock);
  if (newOutOfStock.has(plantId)) {
    newOutOfStock.delete(plantId);
  } else {
    newOutOfStock.add(plantId);
  }
  setOutOfStock(newOutOfStock);
};
```

### Form Submission (`onSubmit`)
```javascript
const handleAddPlant = async (newPlant) => {
  try {
    const response = await fetch('http://localhost:3001/api/plants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newPlant),
    });
    const addedPlant = await response.json();
    setPlants([...plants, addedPlant]);
  } catch (err) {
    // Fallback: add locally
    setPlants([...plants, newPlant]);
  }
};
```

## Technologies Used

- **React 18** - UI library
- **React Hooks** - useEffect, useState
- **Fetch API** - For HTTP requests
- **CSS3** - Styling with gradients and animations
- **Express.js** - Backend server (optional)
- **CORS** - Cross-origin requests

## How to Use

1. **Search**: Type in the search bar to filter plants by name
2. **Toggle Out of Stock**: Click the status button on any plant card to mark it as out of stock
3. **Add New Plant**: Click "+ Add New Plant" to open the form and add a new plant to the shop
4. **Clear Search**: Click the "✕ Clear" button to reset the search

## Available Backend Routes (if using server.js)

- `GET /api/plants` - Get all plants
- `GET /api/plants/:id` - Get plant by ID
- `POST /api/plants` - Add new plant
- `PUT /api/plants/:id` - Update plant
- `DELETE /api/plants/:id` - Delete plant

## Notes

- Out of stock status is **non-persisting** (resets on page refresh) as per requirements
- The app gracefully falls back to mock data if the backend is unavailable
- Search is **case-insensitive**
- Prices are formatted to 2 decimal places

## License

MIT
