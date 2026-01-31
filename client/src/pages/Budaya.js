import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Budaya = () => {
  const [budayaList, setBudayaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  useEffect(() => {
    fetchBudaya();
  }, []);

  const fetchBudaya = async () => {
    try {
      const response = await axios.get('/api/budaya');
      setBudayaList(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching budaya:', error);
      setLoading(false);
    }
  };

  const categories = ['Semua', ...new Set(budayaList.map(item => item.kategori))];
  
  const filteredBudaya = selectedCategory === 'Semua' 
    ? budayaList 
    : budayaList.filter(item => item.kategori === selectedCategory);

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
            Budaya Lokal Merauke Papua
          </h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Jelajahi kekayaan budaya dan tradisi masyarakat Merauke Papua yang telah turun temurun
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

      {/* Budaya Grid */}
      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className="grid grid-2">
            {filteredBudaya.map((budaya) => (
              <div key={budaya.id} className="card">
                <img 
                  src={budaya.gambar} 
                  alt={budaya.nama}
                  onError={(e) => {
                    e.target.src = '/images/placeholder-image.svg';
                  }}
                />
                <div className="card-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                    <h3 className="card-title">{budaya.nama}</h3>
                    <span style={{ 
                      background: '#4a7c59', 
                      color: 'white', 
                      padding: '4px 8px', 
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      fontWeight: '500'
                    }}>
                      {budaya.kategori}
                    </span>
                  </div>
                  
                  <div style={{ 
                    fontSize: '0.9rem', 
                    color: '#666',
                    marginBottom: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    <span>📍</span>
                    <span>{budaya.asal_daerah}</span>
                  </div>
                  
                  {budaya.alamat && (
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#666',
                      marginBottom: '0.5rem'
                    }}>
                      🏠 {budaya.alamat}
                    </div>
                  )}
                  
                  {budaya.jalur_akses && (
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#666',
                      marginBottom: '0.5rem',
                      padding: '6px',
                      backgroundColor: '#f8f9fa',
                      borderRadius: '5px'
                    }}>
                      <strong>🛣️ Akses:</strong> {budaya.jalur_akses}
                    </div>
                  )}
                  
                  {budaya.kondisi_akses && (
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#666',
                      marginBottom: '1rem',
                      fontStyle: 'italic'
                    }}>
                      ℹ️ {budaya.kondisi_akses}
                    </div>
                  )}
                  
                  <p className="card-description" style={{ marginBottom: '1.5rem' }}>
                    {budaya.deskripsi}
                  </p>
                  
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button 
                      className="btn-primary"
                      style={{ padding: '8px 12px', fontSize: '0.8rem', flex: '1', minWidth: '80px' }}
                      onClick={() => {
                        window.location.href = `/peta?lat=${budaya.lokasi.lat}&lng=${budaya.lokasi.lng}&name=${budaya.nama}`;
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
                        const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${budaya.lokasi.lat},${budaya.lokasi.lng}&travelmode=driving`;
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
                        background: '#17a2b8',
                        flex: '1',
                        minWidth: '80px'
                      }}
                      onClick={() => {
                        alert(`Info lebih lanjut tentang ${budaya.nama} - Fitur detail akan segera tersedia!`);
                      }}
                    >
                      ℹ️ Detail
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Heritage Section */}
      <section className="section" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h2 className="section-title">Warisan Budaya Papua</h2>
          <div className="grid grid-3">
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎭</div>
              <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>Seni Pertunjukan</h3>
              <p style={{ lineHeight: '1.8' }}>
                Tarian tradisional Papua seperti Yospan dan Sajojo yang menggambarkan 
                kehidupan sehari-hari dan nilai-nilai spiritual masyarakat.
              </p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎨</div>
              <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>Seni Rupa</h3>
              <p style={{ lineHeight: '1.8' }}>
                Ukiran kayu, lukisan kulit kayu, dan kerajinan tangan yang 
                mencerminkan kepercayaan dan filosofi hidup masyarakat Papua.
              </p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏠</div>
              <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>Arsitektur</h3>
              <p style={{ lineHeight: '1.8' }}>
                Rumah tradisional Honai dan Kariwari yang dibangun dengan 
                teknik dan material lokal yang ramah lingkungan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Values Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            <div>
              <h2 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Nilai-Nilai Budaya
              </h2>
              <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
                Budaya Papua kaya akan nilai-nilai luhur seperti gotong royong, 
                penghormatan terhadap alam, dan kehidupan spiritual yang mendalam. 
                Setiap tradisi memiliki makna filosofis yang mengajarkan keharmonisan 
                antara manusia, alam, dan Sang Pencipta.
              </p>
              <p style={{ lineHeight: '1.8' }}>
                Sistem kekerabatan dan adat istiadat Papua mengutamakan kebersamaan 
                dan saling menghormati, yang tercermin dalam berbagai upacara dan 
                ritual tradisional.
              </p>
            </div>
            <div>
              <h2 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Pelestarian Budaya
              </h2>
              <ul style={{ lineHeight: '2', paddingLeft: '20px' }}>
                <li>Dokumentasi tradisi lisan dan cerita rakyat</li>
                <li>Pelatihan kerajinan tradisional untuk generasi muda</li>
                <li>Festival budaya dan pertunjukan seni</li>
                <li>Pusat pembelajaran budaya Papua</li>
                <li>Kerjasama dengan tokoh adat dan budayawan</li>
                <li>Integrasi budaya dalam program ekowisata</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Budaya;