const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api/wisata', require('./routes/wisata'));
app.use('/api/penginapan', require('./routes/penginapan'));
app.use('/api/kuliner', require('./routes/kuliner'));
app.use('/api/budaya', require('./routes/budaya'));
app.use('/api/cagar-budaya', require('./routes/cagarBudaya'));

// Serve static files from React build
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});