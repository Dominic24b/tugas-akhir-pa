const express = require('express');
const router = express.Router();

// Data dummy untuk penginapan
const penginapanData = [
  {
    id: 1,
    nama: "Wasur Eco Lodge",
    deskripsi: "Penginapan ramah lingkungan di tengah alam Wasur",
    harga_per_malam: 450000,
    fasilitas: ["WiFi", "AC", "Kamar Mandi Dalam", "Restoran"],
    lokasi: { lat: -8.7600, lng: 140.4100 },
    gambar: "/images/eco-lodge.jpg",
    rating: 4.5
  },
  {
    id: 2,
    nama: "Papua Nature Resort",
    deskripsi: "Resort mewah dengan pemandangan savana yang menakjubkan",
    harga_per_malam: 750000,
    fasilitas: ["WiFi", "AC", "Kolam Renang", "Spa", "Restoran"],
    lokasi: { lat: -8.7400, lng: 140.3900 },
    gambar: "/images/nature-resort.jpg",
    rating: 4.8
  },
  {
    id: 3,
    nama: "Wasur Guesthouse",
    deskripsi: "Penginapan sederhana dengan suasana kekeluargaan",
    harga_per_malam: 250000,
    fasilitas: ["WiFi", "Kipas Angin", "Kamar Mandi Bersama"],
    lokasi: { lat: -8.7700, lng: 140.4200 },
    gambar: "/images/guesthouse.jpg",
    rating: 4.2
  },
  {
    id: 4,
    nama: "Mangrove Camp",
    deskripsi: "Camping ground dengan fasilitas lengkap di area mangrove",
    harga_per_malam: 150000,
    fasilitas: ["Tenda", "Toilet Umum", "Area Masak"],
    lokasi: { lat: -8.8100, lng: 140.4600 },
    gambar: "/images/mangrove-camp.jpg",
    rating: 4.0
  }
];

// GET semua penginapan
router.get('/', (req, res) => {
  res.json(penginapanData);
});

// GET penginapan berdasarkan ID
router.get('/:id', (req, res) => {
  const penginapan = penginapanData.find(p => p.id === parseInt(req.params.id));
  if (!penginapan) {
    return res.status(404).json({ message: 'Penginapan tidak ditemukan' });
  }
  res.json(penginapan);
});

module.exports = router;