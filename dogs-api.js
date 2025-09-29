const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory storage for dogs
let dogs = [];

// Routes

// Get all dogs
app.get('/dogs', (req, res) => {
    res.json(dogs);
});

// Get a specific dog by ID
app.get('/dogs/:id', (req, res) => {
    const dog = dogs.find(d => d.id === parseInt(req.params.id));
    if (!dog) {
        return res.status(404).json({ message: 'Dog not found' });
    }
    res.json(dog);
});

// Add a new dog
app.post('/dogs', (req, res) => {
    const { name, breed, dateOfBirth } = req.body;
    if (!name || !breed || !dateOfBirth) {
        return res.status(400).json({ message: 'Name, breed, and date of birth are required' });
    }

    const newDog = {
        id: dogs.length + 1,
        name,
        breed,
        dateOfBirth
    };

    dogs.push(newDog);
    res.status(201).json(newDog);
});

// Update a dog by ID
app.put('/dogs/:id', (req, res) => {
    const dog = dogs.find(d => d.id === parseInt(req.params.id));
    if (!dog) {
        return res.status(404).json({ message: 'Dog not found' });
    }

    const { name, breed, dateOfBirth } = req.body;
    if (name) dog.name = name;
    if (breed) dog.breed = breed;
    if (dateOfBirth) dog.dateOfBirth = dateOfBirth;

    res.json(dog);
});

// Delete a dog by ID
app.delete('/dogs/:id', (req, res) => {
    const dogIndex = dogs.findIndex(d => d.id === parseInt(req.params.id));
    if (dogIndex === -1) {
        return res.status(404).json({ message: 'Dog not found' });
    }

    dogs.splice(dogIndex, 1);
    res.status(204).send();
});

// Start the server
app.listen(port, () => {
    console.log(`Dogs API is running at http://localhost:${port}`);
});