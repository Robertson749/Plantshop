const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Mock database
let plants = [
  { id: 1, name: 'Monstera', price: 25.99, image: '🌿' },
  { id: 2, name: 'Pothos', price: 15.99, image: '🍃' },
  { id: 3, name: 'Snake Plant', price: 20.99, image: '🌱' },
  { id: 4, name: 'Fiddle Leaf Fig', price: 35.99, image: '🌳' },
  { id: 5, name: 'Philodendron', price: 18.99, image: '🌿' },
  { id: 6, name: 'Rubber Plant', price: 28.99, image: '🍃' },
];

// GET all plants
app.get('/api/plants', (req, res) => {
  res.json(plants);
});

// GET plant by ID
app.get('/api/plants/:id', (req, res) => {
  const plant = plants.find(p => p.id === parseInt(req.params.id));
  if (plant) {
    res.json(plant);
  } else {
    res.status(404).json({ message: 'Plant not found' });
  }
});

// POST new plant
app.post('/api/plants', (req, res) => {
  const { name, price, image } = req.body;
  
  if (!name || !price) {
    return res.status(400).json({ message: 'Name and price are required' });
  }

  const newPlant = {
    id: Math.max(...plants.map(p => p.id), 0) + 1,
    name,
    price: parseFloat(price),
    image: image || '🌿',
  };

  plants.push(newPlant);
  res.status(201).json(newPlant);
});

// PUT update plant
app.put('/api/plants/:id', (req, res) => {
  const plant = plants.find(p => p.id === parseInt(req.params.id));
  
  if (!plant) {
    return res.status(404).json({ message: 'Plant not found' });
  }

  if (req.body.name) plant.name = req.body.name;
  if (req.body.price) plant.price = parseFloat(req.body.price);
  if (req.body.image) plant.image = req.body.image;

  res.json(plant);
});

// DELETE plant
app.delete('/api/plants/:id', (req, res) => {
  const index = plants.findIndex(p => p.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({ message: 'Plant not found' });
  }

  const deletedPlant = plants.splice(index, 1);
  res.json(deletedPlant[0]);
});

app.listen(PORT, () => {
  console.log(`🌱 Plant Shop Backend running on http://localhost:${PORT}`);
});
