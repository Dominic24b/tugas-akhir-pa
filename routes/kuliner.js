const express = require('express');
const router = express.Router();

// Data dummy untuk kuliner
const kulinerData = [
  {
    id: 1,
    nama: "Ikan Bakar Wasur",
    deskripsi: "Ikan segar dari perairan Wasur dengan bumbu khas Papua",
    harga: 85000,
    kategori: "Makanan Utama",
    lokasi: { lat: -8.7650, lng: 140.4050 },
    gambar: "/images/ikan-bakar.jpg",
    restoran: "Warung Pantai Wasur"
  },
  {
    id: 2,
    nama: "Sagu Bakar",
    deskripsi: "Makanan tradisional Papua dari tepung sagu",
    harga: 25000,
    kategori: "Makanan Tradisional",
    lokasi: { lat: -8.7550, lng: 140.3950 },
    gambar: "/images/sagu-bakar.jpg",
    restoran: "Rumah Makan Sagu Mama"
  },
  {
    id: 3,
    nama: "Udang Galah Bakar",
    deskripsi: "Udang galah segar dengan sambal khas Papua",
    harga: 120000,
    kategori: "Seafood",
    lokasi: { lat: -8.7800, lng: 140.4300 },
    gambar: "/images/udang-galah.jpg",
    restoran: "Seafood Wasur"
  },
  {
    id: 4,
    nama: "Papeda",
    deskripsi: "Makanan pokok Papua dari tepung sagu dengan kuah ikan",
    harga: 35000,
    kategori: "Makanan Tradisional",
    lokasi: { lat: -8.7450, lng: 140.3850 },
    gambar: "/images/papeda.jpg",
    restoran: "Dapur Papua Asli"
  },
  {
    id: 5,
    nama: "Es Kelapa Muda",
    deskripsi: "Minuman segar dari kelapa muda lokal",
    harga: 15000,
    kategori: "Minuman",
    lokasi: { lat: -8.7600, lng: 140.4000 },
    gambar: "/images/es-kelapa.jpg",
    restoran: "Warung Kelapa Segar"
  }
];

// GET semua kuliner
router.get('/', (req, res) => {
  res.json(kulinerData);
});

// GET kuliner berdasarkan ID
router.get('/:id', (req, res) => {
  const kuliner = kulinerData.find(k => k.id === parseInt(req.params.id));
  if (!kuliner) {
    return res.status(404).json({ message: 'Kuliner tidak ditemukan' });
  }
  res.json(kuliner);
});

module.exports = router;