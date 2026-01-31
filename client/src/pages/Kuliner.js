import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Kuliner = () => {
  const [kulinerList, setKulinerList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  useEffect(() => {
    fetchKuliner();
  }, []);

  const fetchKuliner = async () => {
    try {
      const response = await axios.get('/api/kuliner');
      setKulinerList(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching kuliner:', error);
      setLoading(false);
    }
  };

  const categories = ['Semua', ...new Set(kulinerList.map(item => item.kategori))];
  
  const filteredKuliner = selectedCategory === 'Semua' 
    ? kulinerList 
    : kulinerList.filter(item => item.kategori === selectedCategory);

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
            Kuliner Khas Merauke Papua
          </h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Nikmati cita rasa autentik Papua dengan berbagai hidangan tradisional khas Merauke
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="section" style={{ paddingTop: '2rem', paddingBottom: '1rem' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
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
                  fontWeight: '500'
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Kuliner Grid */}
      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className="grid grid-3">
            {filteredKuliner.map((kuliner) => (
              <div key={kuliner.id} className="card">
                <img 
                  src={kuliner.gambar} 
                  alt={kuliner.nama}
                  onError={(e) => {
                    e.target.src = '/images/placeholder-image.svg';
                  }}
                />
                <div className="card-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                    <h3 className="card-title">{kuliner.nama}</h3>
                    <span style={{ 
                      background: '#4a7c59', 
                      color: 'white', 
                      padding: '4px 8px', 
                      borderRadius: '12px',
                      fontSize: '0.7rem',
                      fontWeight: '500'
                    }}>
                      {kuliner.kategori}
                    </span>
                  </div>
                  
                  <p className="card-description" style={{ marginBottom: '1rem' }}>
                    {kuliner.deskripsi}
                  </p>
                  
                  <div style={{ 
                    fontSize: '0.9rem', 
                    color: '#666',
                    marginBottom: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    <span>📍</span>
                    <span>{kuliner.restoran}</span>
                  </div>
                  
                  {kuliner.alamat && (
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#666',
                      marginBottom: '1rem',
                      fontStyle: 'italic'
                    }}>
                      🏠 {kuliner.alamat}
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div className="price" style={{ fontSize: '1.1rem' }}>
                      Rp {kuliner.harga.toLocaleString('id-ID')}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button 
                      className="btn-primary"
                      style={{ padding: '8px 12px', fontSize: '0.8rem', flex: '1', minWidth: '80px' }}
                      onClick={() => {
                        window.location.href = `/peta?lat=${kuliner.lokasi.lat}&lng=${kuliner.lokasi.lng}&name=${kuliner.restoran}`;
                      }}
                    >
                      🗺️ Peta
                    </button>
                    <button 
                      className="btn-primary"
                      style={{ 
                        padding: '8px 12px', 
                        fontSize: '0.8rem',
                        background: '#4285f4',
                        flex: '1',
                        minWidth: '80px'
                      }}
                      onClick={() => {
                        const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${kuliner.lokasi.lat},${kuliner.lokasi.lng}&travelmode=driving`;
                        window.open(googleMapsUrl, '_blank');
                      }}
                    >
                      🚗 Rute
                    </button>
                    <button 
                      className="btn-primary"
                      style={{ 
                        padding: '8px 12px', 
                        fontSize: '0.8rem',
                        background: '#00d4ff',
                        flex: '1',
                        minWidth: '70px'
                      }}
                      onClick={() => {
                        const wazeUrl = `https://waze.com/ul?ll=${kuliner.lokasi.lat},${kuliner.lokasi.lng}&navigate=yes`;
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
                Tentang Kuliner Papua
              </h2>
              <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
                Kuliner Papua memiliki cita rasa yang unik dan khas, menggunakan bahan-bahan 
                lokal seperti sagu, ikan segar, dan rempah-rempah tradisional. Setiap hidangan 
                memiliki cerita dan makna budaya yang mendalam.
              </p>
              <p style={{ lineHeight: '1.8' }}>
                Sagu merupakan makanan pokok utama masyarakat Papua, yang diolah menjadi 
                berbagai hidangan lezat seperti papeda, sagu bakar, dan masih banyak lagi.
              </p>
            </div>
            <div>
              <h2 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Tips Menikmati Kuliner
              </h2>
              <ul style={{ lineHeight: '2', paddingLeft: '20px' }}>
                <li>Coba papeda dengan kuah ikan yang segar</li>
                <li>Jangan lewatkan ikan bakar khas Papua</li>
                <li>Nikmati udang galah yang merupakan spesialitas lokal</li>
                <li>Cicipi sagu dalam berbagai olahan</li>
                <li>Minum es kelapa muda untuk menyegarkan</li>
                <li>Tanyakan kepada penduduk lokal untuk rekomendasi terbaik</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Kuliner;