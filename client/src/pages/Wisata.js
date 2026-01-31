import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Wisata = () => {
  const [wisataList, setWisataList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWisata();
  }, []);

  const fetchWisata = async () => {
    try {
      const response = await axios.get('/api/wisata');
      setWisataList(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching wisata:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ paddingTop: '100px', textAlign: 'center' }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Header Section */}
      <section className="section" style={{ 
        background: 'linear-gradient(135deg, #2c5530 0%, #4a7c59 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
            Destinasi Wisata Merauke Papua
          </h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Jelajahi keindahan alam dan budaya Merauke dengan berbagai destinasi wisata yang menakjubkan
          </p>
        </div>
      </section>

      {/* Wisata Grid */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {wisataList.map((wisata) => (
              <div key={wisata.id} className="card">
                <img 
                  src={wisata.gambar} 
                  alt={wisata.nama}
                  onError={(e) => {
                    e.target.src = '/images/placeholder-image.svg';
                  }}
                />
                <div className="card-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                    <h3 className="card-title">{wisata.nama}</h3>
                    <span style={{ 
                      background: '#4a7c59', 
                      color: 'white', 
                      padding: '4px 8px', 
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      fontWeight: '500'
                    }}>
                      {wisata.kategori}
                    </span>
                  </div>
                  <p className="card-description">{wisata.deskripsi}</p>
                  {wisata.alamat && (
                    <div style={{ 
                      fontSize: '0.9rem', 
                      color: '#666',
                      marginBottom: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}>
                      <span>📍</span>
                      <span>{wisata.alamat}</span>
                    </div>
                  )}
                  
                  {wisata.jalur_akses && (
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#666',
                      marginBottom: '0.5rem',
                      padding: '8px',
                      backgroundColor: '#f8f9fa',
                      borderRadius: '5px'
                    }}>
                      <strong>🛣️ Jalur Akses:</strong><br />
                      {wisata.jalur_akses}
                    </div>
                  )}
                  
                  {wisata.kondisi_jalan && (
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#666',
                      marginBottom: '1rem',
                      fontStyle: 'italic'
                    }}>
                      ℹ️ {wisata.kondisi_jalan}
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div className="price">
                      Tiket: Rp {wisata.harga_tiket.toLocaleString('id-ID')}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button 
                      className="btn-primary"
                      style={{ padding: '8px 16px', fontSize: '0.9rem', flex: '1', minWidth: '120px' }}
                      onClick={() => {
                        window.location.href = `/peta?lat=${wisata.lokasi.lat}&lng=${wisata.lokasi.lng}&name=${wisata.nama}`;
                      }}
                    >
                      🗺️ Lihat Peta
                    </button>
                    <button 
                      className="btn-primary"
                      style={{ 
                        padding: '8px 16px', 
                        fontSize: '0.9rem',
                        background: '#4285f4',
                        flex: '1',
                        minWidth: '120px'
                      }}
                      onClick={() => {
                        const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${wisata.lokasi.lat},${wisata.lokasi.lng}&travelmode=driving`;
                        window.open(googleMapsUrl, '_blank');
                      }}
                    >
                      🚗 Navigasi
                    </button>
                    <button 
                      className="btn-primary"
                      style={{ 
                        padding: '8px 16px', 
                        fontSize: '0.9rem',
                        background: '#00d4ff',
                        flex: '1',
                        minWidth: '100px'
                      }}
                      onClick={() => {
                        const wazeUrl = `https://waze.com/ul?ll=${wisata.lokasi.lat},${wisata.lokasi.lng}&navigate=yes`;
                        window.open(wazeUrl, '_blank');
                      }}
                    >
                      Waze
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="section" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="grid grid-2">
            <div>
              <h2 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Tips Berkunjung
              </h2>
              <ul style={{ lineHeight: '2', paddingLeft: '20px' }}>
                <li>Bawa perlengkapan hiking dan kamera</li>
                <li>Gunakan pakaian yang nyaman dan sepatu trekking</li>
                <li>Bawa obat-obatan pribadi dan sunscreen</li>
                <li>Hormati aturan taman nasional</li>
                <li>Jaga kebersihan lingkungan</li>
              </ul>
            </div>
            <div>
              <h2 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Jam Operasional
              </h2>
              <div style={{ lineHeight: '2' }}>
                <p><strong>Senin - Jumat:</strong> 08:00 - 17:00 WITA</p>
                <p><strong>Sabtu - Minggu:</strong> 07:00 - 18:00 WITA</p>
                <p><strong>Hari Libur:</strong> 07:00 - 18:00 WITA</p>
                <p style={{ marginTop: '1rem', fontStyle: 'italic', color: '#666' }}>
                  *Jam operasional dapat berubah tergantung kondisi cuaca
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Wisata;