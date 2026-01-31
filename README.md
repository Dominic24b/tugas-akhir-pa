# Sistem Informasi Keanekaragaman Hayati dan Daya Tarik Ekowisata Taman Nasional Wasur Papua

Website informasi ekowisata modern dan dinamis untuk Taman Nasional Wasur Papua yang menampilkan berbagai destinasi wisata, penginapan, kuliner, budaya lokal, dan cagar budaya dengan peta interaktif.

## 🌿 Fitur Utama

### 📱 Dashboard
- Hero section dengan desain menarik
- Slider wisata otomatis dengan navigasi
- Quick access cards ke semua layanan
- Informasi tentang Taman Nasional Wasur

### 🏞️ Halaman Wisata
- Grid destinasi wisata dengan gambar
- Informasi harga tiket masuk
- Kategori wisata (Pantai, Savana, Hutan, Danau)
- Link langsung ke lokasi di peta

### 🏨 Halaman Penginapan
- Daftar akomodasi dengan rating bintang
- Harga per malam dan fasilitas
- Sistem booking (placeholder)
- Filter berdasarkan tipe penginapan

### 🍽️ Halaman Kuliner
- Menu makanan dan minuman khas Papua
- Filter berdasarkan kategori kuliner
- Informasi harga dan lokasi restoran
- Deskripsi hidangan tradisional

### 🎭 Halaman Budaya Lokal
- Informasi seni dan budaya Papua
- Kategori: Tarian, Kerajinan, Arsitektur, Ritual
- Nilai-nilai budaya dan upaya pelestarian
- Lokasi pusat budaya

### 🏛️ Halaman Cagar Budaya
- Situs bersejarah dan arkeologi
- Status perlindungan dan tahun penemuan
- Aturan kunjungan dan konservasi
- Virtual tour (placeholder)

### 🗺️ Peta Interaktif
- Peta Leaflet dengan marker custom
- Filter berdasarkan kategori lokasi
- Popup informasi detail
- Legenda dan panduan navigasi
- Koordinat GPS untuk navigasi eksternal

## 🛠️ Teknologi yang Digunakan

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React 18** - UI library
- **React Router DOM** - Routing
- **Axios** - HTTP client
- **Leaflet & React-Leaflet** - Peta interaktif
- **CSS3** - Styling dengan gradients dan animations

### Desain
- **Responsive Design** - Mobile-first approach
- **Modern UI/UX** - Clean dan user-friendly
- **Color Scheme** - Hijau alam (#2c5530, #4a7c59)
- **Typography** - Font Poppins
- **Icons** - Emoji dan custom icons

## 🚀 Instalasi dan Menjalankan

### Prerequisites
- Node.js (v14 atau lebih baru)
- npm atau yarn

### Langkah Instalasi

1. **Clone atau download project**
```bash
git clone <repository-url>
cd wasur-ekowisata
```

2. **Install dependencies backend**
```bash
npm install
```

3. **Install dependencies frontend**
```bash
cd client
npm install
cd ..
```

4. **Jalankan development server**
```bash
npm run dev
```

Atau jalankan secara terpisah:

**Backend (Terminal 1):**
```bash
npm run server
```

**Frontend (Terminal 2):**
```bash
npm run client
```

### 🌐 Akses Website
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📁 Struktur Project

```
wasur-ekowisata/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Komponen reusable
│   │   ├── pages/          # Halaman utama
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── routes/                 # API routes
│   ├── wisata.js
│   ├── penginapan.js
│   ├── kuliner.js
│   ├── budaya.js
│   └── cagarBudaya.js
├── server.js              # Express server
├── package.json
└── README.md
```

## 🎯 API Endpoints

### Wisata
- `GET /api/wisata` - Semua destinasi wisata
- `GET /api/wisata/:id` - Detail wisata

### Penginapan
- `GET /api/penginapan` - Semua penginapan
- `GET /api/penginapan/:id` - Detail penginapan

### Kuliner
- `GET /api/kuliner` - Semua kuliner
- `GET /api/kuliner/:id` - Detail kuliner

### Budaya
- `GET /api/budaya` - Semua budaya lokal
- `GET /api/budaya/:id` - Detail budaya

### Cagar Budaya
- `GET /api/cagar-budaya` - Semua cagar budaya
- `GET /api/cagar-budaya/:id` - Detail cagar budaya

## 🎨 Fitur Desain

### Responsif
- Mobile-first design
- Breakpoint untuk tablet dan desktop
- Grid layout yang adaptif

### Interaktif
- Hover effects pada cards
- Smooth transitions
- Loading states
- Error handling

### Modern
- Gradient backgrounds
- Card-based layout
- Clean typography
- Consistent spacing

## 🔮 Pengembangan Selanjutnya

### Fitur yang Dapat Ditambahkan
- [ ] Sistem autentikasi pengguna
- [ ] Booking online terintegrasi
- [ ] Payment gateway
- [ ] Review dan rating
- [ ] Galeri foto/video
- [ ] Cuaca real-time
- [ ] Notifikasi push
- [ ] Multilingual support
- [ ] Dark mode
- [ ] Progressive Web App (PWA)

### Integrasi Database
- [ ] MongoDB untuk data dinamis
- [ ] Image upload dan storage
- [ ] User management
- [ ] Analytics dan reporting

## 📞 Kontak

Untuk informasi lebih lanjut tentang Taman Nasional Wasur Papua atau pengembangan website ini, silakan hubungi:

- **Email**: info@wasur-ekowisata.id
- **Website**: www.wasur-ekowisata.id
- **Alamat**: Taman Nasional Wasur, Papua, Indonesia

---

**Dikembangkan dengan ❤️ untuk melestarikan keanekaragaman hayati dan budaya Papua**