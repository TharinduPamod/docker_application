const express = require('express');
const path = require('path');
const axios = require('axios');

const app = express();
const port = 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());

const BACKEND_URL = process.env.BACKEND_URL || 'http://backend:3001';

// Serve HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Proxy API requests to backend
app.get('/api/data', async (req, res) => {
  try {
    const response = await axios.get(`${BACKEND_URL}/api/data`);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching data from backend:', error.message);
    res.status(500).json({ error: 'Cannot connect to backend' });
  }
});

app.post('/api/data', async (req, res) => {
  try {
    const response = await axios.post(`${BACKEND_URL}/api/data`, req.body);
    res.json(response.data);
  } catch (error) {
    console.error('Error posting data to backend:', error.message);
    res.status(500).json({ error: 'Cannot connect to backend' });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Frontend server running on port ${port}`);
});