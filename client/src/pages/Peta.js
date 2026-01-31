import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import axios from 'axios';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different categories
const createCustomIcon = (color) => {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color:${color};width:25px;height:25px;border-radius:50%;border:3px solid white;box-shadow:0 2px 5px rgba(0,0,0,0.3);"></div>`,
    iconSize: [25, 25],
    iconAnchor: [12, 12]
  });
};

const icons = {
  wisata: createCustomIcon('#4a7c59'),
  penginapan: createCustomIcon('#007bff'),
  kuliner: createCustomIcon('#fd7e14'),
  budaya: createCustomIcon('#6f42c1'),
  cagarBudaya: createCustomIcon('#dc3545')
};

const Peta = () => {
  const [allLocations, setAllLocations] = useState([]);
  const [filteredLocations, setFilteredLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [mapCenter, setMapCenter] = useState([-8.7600, 140.4100]);

  useEffect(() => {
    fetchAllData();
    
    // Check if there are URL parameters for specific location
    const urlParams = new URLSearchParams(window.location.search);
    const lat = urlParams.get('lat');
    const lng = urlParams.get('lng');
    
    if (lat && lng) {
      setMapCenter([parseFloat(lat), parseFloat(lng)]);
    }
  }, []);

  useEffect(() => {
    if (selectedCategory === 'Semua') {
      setFilteredLocations(allLocations);
    } else {
      setFilteredLocations(allLocations.filter(loc => loc.category === selectedCategory));
    }
  }, [selectedCategory, allLocations]);

  const fetchAllData = async () => {
    try {
      const [wisataRes, penginapanRes, kulinerRes, budayaRes, cagarRes] = await Promise.all([
        axios.get('/api/wisata'),
        axios.get('/api/penginapan'),
        axios.get('/api/kuliner'),
        axios.get('/api/budaya'),
        axios.get('/api/cagar-budaya')
      ]);

      const locations = [
        ...wisataRes.data.map(item => ({
          ...item,
          category: 'wisata',
          categoryName: 'Wisata',
          icon: icons.wisata,
          info: `Tiket: Rp ${item.harga_tiket?.toLocaleString('id-ID') || 'N/A'}`
        })),
        ...penginapanRes.data.map(item => ({
          ...item,
          category: 'penginapan',
          categoryName: 'Penginapan',
          icon: icons.penginapan,
          info: `Harga: Rp ${item.harga_per_malam?.toLocaleString('id-ID') || 'N/A'}/malam`
        })),
        ...kulinerRes.data.map(item => ({
          ...item,
          category: 'kuliner',
          categoryName: 'Kuliner',
          icon: icons.kuliner,
          info: `Harga: Rp ${item.harga?.toLocaleString('id-ID') || 'N/A'}`
        })),
        ...budayaRes.data.map(item => ({
          ...item,
          category: 'budaya',
          categoryName: 'Budaya Lokal',
          icon: icons.budaya,
          info: `Asal: ${item.asal_daerah || 'N/A'}`
        })),
        ...cagarRes.data.map(item => ({
          ...item,
          category: 'cagarBudaya',
          categoryName: 'Cagar Budaya',
          icon: icons.cagarBudaya,
          info: `Status: ${item.status || 'N/A'}`
        }))
      ];

      setAllLocations(locations);
      setFilteredLocations(locations);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const categories = [
    'Semua',
    'wisata',
    'penginapan', 
    'kuliner',
    'budaya',
    'cagarBudaya'
  ];

  const getCategoryDisplayName = (category) => {
    const names = {
      'Semua': 'Semua Lokasi',
      'wisata': 'Wisata',
      'penginapan': 'Penginapan',
      'kuliner': 'Kuliner',
      'budaya': 'Budaya Lokal',
      'cagarBudaya': 'Cagar Budaya'
    };
    return names[category] || category;
  };

  if (loading) {
    return (
      <div style={{ paddingTop: '100px', textAlign: 'center' }}>
        <h2>Loading peta...</h2>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Header Section */}
      <section className="section" style={{ 
        background: 'linear-gradient(135deg, #2c5530 0%, #4a7c59 100%)',
        color: 'white',
        textAlign: 'center',
        paddingBottom: '2rem'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
            Peta Lokasi Wisata Merauke Papua
          </h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Temukan semua destinasi wisata, penginapan, kuliner, dan situs budaya Merauke dalam satu peta interaktif
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section style={{ padding: '2rem 0', backgroundColor: 'white' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '1rem' }}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: '8px 20px',
                  border: 'none',
                  borderRadius: '25px',
                  background: selectedCategory === category ? '#4a7c59' : '#e8f5e8',
                  color: selectedCategory === category ? 'white' : '#2c5530',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontWeight: '500',
                  fontSize: '0.9rem'
                }}
              >
                {getCategoryDisplayName(category)} ({
                  category === 'Semua' 
                    ? allLocations.length 
                    : allLocations.filter(loc => loc.category === category).length
                })
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section style={{ padding: '0 0 2rem 0' }}>
        <div className="container">
          <div className="map-container">
            <MapContainer
              center={mapCenter}
              zoom={11}
              style={{ height: '500px', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              
              {filteredLocations.map((location) => (
                <Marker
                  key={`${location.category}-${location.id}`}
                  position={[location.lokasi.lat, location.lokasi.lng]}
                  icon={location.icon}
                >
                  <Popup>
                    <div style={{ minWidth: '200px' }}>
                      <h3 style={{ margin: '0 0 8px 0', color: '#2c5530' }}>
                        {location.nama}
                      </h3>
                      <div style={{ 
                        background: '#4a7c59', 
                        color: 'white', 
                        padding: '2px 8px', 
                        borderRadius: '12px',
                        fontSize: '0.8rem',
                        display: 'inline-block',
                        marginBottom: '8px'
                      }}>
                        {location.categoryName}
                      </div>
                      <p style={{ margin: '8px 0', fontSize: '0.9rem' }}>
                        {location.deskripsi}
                      </p>
                      <p style={{ margin: '8px 0', fontWeight: 'bold', color: '#4a7c59' }}>
                        {location.info}
                      </p>
                      {location.restoran && (
                        <p style={{ margin: '4px 0', fontSize: '0.8rem', color: '#666' }}>
                          📍 {location.restoran}
                        </p>
                      )}
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </section>

      {/* Legend */}
      <section style={{ padding: '2rem 0', backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h3 style={{ textAlign: 'center', marginBottom: '2rem', color: '#2c5530' }}>
            Legenda Peta
          </h3>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#4a7c59' }}></div>
              <span>Tempat Wisata</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#007bff' }}></div>
              <span>Penginapan</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#fd7e14' }}></div>
              <span>Kuliner</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#6f42c1' }}></div>
              <span>Budaya Lokal</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#dc3545' }}></div>
              <span>Cagar Budaya</span>
            </div>
          </div>
        </div>
      </section>

      {/* Map Info */}
      <section style={{ padding: '2rem 0' }}>
        <div className="container">
          <div className="grid grid-2">
            <div>
              <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Cara Menggunakan Peta
              </h3>
              <ul style={{ lineHeight: '2', paddingLeft: '20px' }}>
                <li>Klik pada marker untuk melihat detail lokasi</li>
                <li>Gunakan filter kategori untuk menyaring lokasi</li>
                <li>Zoom in/out untuk melihat area lebih detail</li>
                <li>Drag peta untuk menjelajahi area lain</li>
                <li>Klik "Lihat Lokasi" di halaman lain untuk langsung menuju titik tersebut</li>
              </ul>
            </div>
            <div>
              <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Informasi Navigasi
              </h3>
              <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
                Koordinat yang ditampilkan menggunakan sistem GPS standar. 
                Anda dapat menggunakan aplikasi navigasi seperti Google Maps 
                atau Waze dengan memasukkan koordinat yang tertera.
              </p>
              <p style={{ lineHeight: '1.8', fontSize: '0.9rem', color: '#666' }}>
                Pastikan untuk mempersiapkan perjalanan dengan baik dan 
                membawa perlengkapan yang diperlukan sesuai dengan destinasi yang akan dikunjungi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Peta;