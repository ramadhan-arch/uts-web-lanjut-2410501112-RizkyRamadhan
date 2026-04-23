const express = require('express');
const cors = require('cors');
require('dotenv').config();

const resepRoutes = require('./routes/resepRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Semua route pakai prefix /api
app.use('/api', resepRoutes);

// Route fallback
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint tidak ditemukan' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
});