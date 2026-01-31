const express = require('express');
const router = express.Router();

// Data dummy untuk cagar budaya
const cagarBudayaData = [
  {
    id: 1,
    nama: "Situs Megalitik Wasur",
    deskripsi: "Situs bersejarah dengan batu-batu megalitik kuno",
    tahun_ditemukan: 1985,
    status: "Cagar Budaya Nasional",
    lokasi: { lat: -8.7350, lng: 140.3750 },
    gambar: "/images/megalitik.jpg",
    kategori: "Situs Arkeologi"
  },
  {
    id: 2,
    nama: "Gua Lukisan Purba",
    deskripsi: "Gua dengan lukisan-lukisan purba dari zaman prasejarah",
    tahun_ditemukan: 1992,
    status: "Warisan Budaya",
    lokasi: { lat: -8.7800, lng: 140.4400 },
    gambar: "/images/gua-lukisan.jpg",
    kategori: "Gua Bersejarah"
  },
  {
    id: 3,
    nama: "Benteng Kolonial Belanda",
    deskripsi: "Reruntuhan benteng peninggalan masa kolonial Belanda",
    tahun_ditemukan: 1960,
    status: "Benda Cagar Budaya",
    lokasi: { lat: -8.7650, lng: 140.4150 },
    gambar: "/images/benteng-belanda.jpg",
    kategori: "Bangunan Bersejarah"
  },
  {
    id: 4,
    nama: "Makam Raja Wasur",
    deskripsi: "Kompleks makam raja-raja lokal dengan arsitektur unik",
    tahun_ditemukan: 1978,
    status: "Situs Bersejarah",
    lokasi: { lat: -8.7450, lng: 140.3950 },
    gambar: "/images/makam-raja.jpg",
    kategori: "Makam Bersejarah"
  }
];

// GET semua cagar budaya
router.get('/', (req, res) => {
  res.json(cagarBudayaData);
});

// GET cagar budaya berdasarkan ID
router.get('/:id', (req, res) => {
  const cagarBudaya = cagarBudayaData.find(c => c.id === parseInt(req.params.id));
  if (!cagarBudaya) {
    return res.status(404).json({ message: 'Cagar budaya tidak ditemukan' });
  }
  res.json(cagarBudaya);
});

module.exports = router;