const express = require('express');
const router = express.Router();

// Data dummy untuk wisata
const wisataData = [
  {
    id: 1,
    nama: "Pantai Wasur",
    deskripsi: "Pantai eksotis dengan keanekaragaman hayati laut yang menakjubkan",
    harga_tiket: 25000,
    lokasi: { lat: -8.7832, lng: 140.4167 },
    gambar: "/images/pantai-wasur.jpg",
    kategori: "Pantai"
  },
  {
    id: 2,
    nama: "Savana Wasur",
    deskripsi: "Padang savana luas dengan berbagai satwa endemik Papua",
    harga_tiket: 30000,
    lokasi: { lat: -8.7500, lng: 140.4000 },
    gambar: "/images/savana-wasur.jpg",
    kategori: "Savana"
  },
  {
    id: 3,
    nama: "Hutan Mangrove",
    deskripsi: "Ekosistem mangrove dengan keanekaragaman hayati tinggi",
    harga_tiket: 20000,
    lokasi: { lat: -8.8000, lng: 140.4500 },
    gambar: "/images/mangrove.jpg",
    kategori: "Hutan"
  },
  {
    id: 4,
    nama: "Danau Rombebai",
    deskripsi: "Danau alami dengan berbagai spesies burung air",
    harga_tiket: 35000,
    lokasi: { lat: -8.7200, lng: 140.3800 },
    gambar: "/images/danau-rombebai.jpg",
    kategori: "Danau"
  }
];

// GET semua wisata
router.get('/', (req, res) => {
  res.json(wisataData);
});

// GET wisata berdasarkan ID
router.get('/:id', (req, res) => {
  const wisata = wisataData.find(w => w.id === parseInt(req.params.id));
  if (!wisata) {
    return res.status(404).json({ message: 'Wisata tidak ditemukan' });
  }
  res.json(wisata);
});

module.exports = router;