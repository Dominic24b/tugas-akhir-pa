const express = require('express');
const router = express.Router();

// Data dummy untuk budaya lokal
const budayaData = [
  {
    id: 1,
    nama: "Tarian Yospan",
    deskripsi: "Tarian tradisional Papua yang menggambarkan kegembiraan dan persatuan",
    asal_daerah: "Papua",
    lokasi: { lat: -8.7500, lng: 140.4000 },
    gambar: "/images/tarian-yospan.jpg",
    kategori: "Tarian"
  },
  {
    id: 2,
    nama: "Ukiran Asmat",
    deskripsi: "Seni ukir kayu khas suku Asmat dengan motif spiritual",
    asal_daerah: "Asmat, Papua",
    lokasi: { lat: -8.7600, lng: 140.4100 },
    gambar: "/images/ukiran-asmat.jpg",
    kategori: "Kerajinan"
  },
  {
    id: 3,
    nama: "Rumah Honai",
    deskripsi: "Rumah tradisional Papua berbentuk bulat dengan atap jerami",
    asal_daerah: "Papua Pegunungan",
    lokasi: { lat: -8.7400, lng: 140.3900 },
    gambar: "/images/rumah-honai.jpg",
    kategori: "Arsitektur"
  },
  {
    id: 4,
    nama: "Noken Papua",
    deskripsi: "Tas tradisional Papua yang terbuat dari serat tumbuhan",
    asal_daerah: "Papua",
    lokasi: { lat: -8.7700, lng: 140.4200 },
    gambar: "/images/noken.jpg",
    kategori: "Kerajinan"
  },
  {
    id: 5,
    nama: "Upacara Bakar Batu",
    deskripsi: "Ritual tradisional memasak dengan batu panas",
    asal_daerah: "Papua Pegunungan",
    lokasi: { lat: -8.7300, lng: 140.3800 },
    gambar: "/images/bakar-batu.jpg",
    kategori: "Ritual"
  }
];

// GET semua budaya
router.get('/', (req, res) => {
  res.json(budayaData);
});

// GET budaya berdasarkan ID
router.get('/:id', (req, res) => {
  const budaya = budayaData.find(b => b.id === parseInt(req.params.id));
  if (!budaya) {
    return res.status(404).json({ message: 'Budaya tidak ditemukan' });
  }
  res.json(budaya);
});

module.exports = router;