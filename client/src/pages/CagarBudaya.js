import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CagarBudaya = () => {
  const [cagarBudayaList, setCagarBudayaList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCagarBudaya();
  }, []);

  const fetchCagarBudaya = async () => {
    try {
      const response = await axios.get('/api/cagar-budaya');
      setCagarBudayaList(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching cagar budaya:', error);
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
            Cagar Budaya Merauke Papua
          </h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Jelajahi situs bersejarah dan warisan budaya yang dilindungi di kawasan Merauke
          </p>
        </div>
      </section>

      {/* Cagar Budaya Grid */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {cagarBudayaList.map((cagar) => (
              <div key={cagar.id} className="card">
                <img 
                  src={cagar.gambar} 
                  alt={cagar.nama}
                  onError={(e) => {
                    e.target.src = '/images/placeholder-image.svg';
                  }}
                />
                <div className="card-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                    <h3 className="card-title">{cagar.nama}</h3>
                    <span style={{ 
                      background: '#dc3545', 
                      color: 'white', 
                      padding: '4px 8px', 
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      fontWeight: '500'
                    }}>
                      {cagar.kategori}
                    </span>
                  </div>
                  
                  <div style={{ 
                    display: 'flex', 
                    gap: '15px', 
                    marginBottom: '1rem',
                    fontSize: '0.9rem',
                    color: '#666'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span>📅</span>
                      <span>Ditemukan: {cagar.tahun_ditemukan}</span>
                    </div>
                  </div>
                  
                  {cagar.alamat && (
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#666',
                      marginBottom: '0.5rem'
                    }}>
                      📍 {cagar.alamat}
                    </div>
                  )}
                  
                  {cagar.jalur_akses && (
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#666',
                      marginBottom: '0.5rem',
                      padding: '6px',
                      backgroundColor: '#f8f9fa',
                      borderRadius: '5px'
                    }}>
                      <strong>🛣️ Akses:</strong> {cagar.jalur_akses}
                    </div>
                  )}
                  
                  {cagar.kondisi_akses && (
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#666',
                      marginBottom: '1rem',
                      fontStyle: 'italic'
                    }}>
                      ℹ️ {cagar.kondisi_akses}
                    </div>
                  )}
                  
                  <div style={{ 
                    background: '#e8f5e8',
                    color: '#2c5530',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}>
                    Status: {cagar.status}
                  </div>
                  
                  <p className="card-description" style={{ marginBottom: '1.5rem' }}>
                    {cagar.deskripsi}
                  </p>
                  
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button 
                      className="btn-primary"
                      style={{ padding: '8px 12px', fontSize: '0.8rem', flex: '1', minWidth: '80px' }}
                      onClick={() => {
                        window.location.href = `/peta?lat=${cagar.lokasi.lat}&lng=${cagar.lokasi.lng}&name=${cagar.nama}`;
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
                        const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${cagar.lokasi.lat},${cagar.lokasi.lng}&travelmode=driving`;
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
                        background: '#6f42c1',
                        flex: '1',
                        minWidth: '80px'
                      }}
                      onClick={() => {
                        alert(`Informasi detail ${cagar.nama} - Fitur virtual tour akan segera tersedia!`);
                      }}
                    >
                      🎥 Tour
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Information */}
      <section className="section" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h2 className="section-title">Pentingnya Pelestarian Cagar Budaya</h2>
          <div className="grid grid-3">
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏛️</div>
              <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>Nilai Sejarah</h3>
              <p style={{ lineHeight: '1.8' }}>
                Setiap situs cagar budaya menyimpan jejak peradaban dan sejarah 
                yang berharga bagi generasi mendatang.
              </p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔬</div>
              <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>Penelitian</h3>
              <p style={{ lineHeight: '1.8' }}>
                Situs-situs ini menjadi laboratorium alam untuk penelitian 
                arkeologi, antropologi, dan sejarah.
              </p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎓</div>
              <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>Edukasi</h3>
              <p style={{ lineHeight: '1.8' }}>
                Memberikan pembelajaran langsung tentang sejarah dan 
                budaya Papua kepada masyarakat dan wisatawan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Conservation Efforts */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            <div>
              <h2 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Upaya Konservasi
              </h2>
              <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
                Taman Nasional Wasur berkomitmen untuk melestarikan warisan budaya 
                melalui berbagai program konservasi yang melibatkan masyarakat lokal, 
                peneliti, dan pemerintah.
              </p>
              <ul style={{ lineHeight: '2', paddingLeft: '20px' }}>
                <li>Dokumentasi dan pemetaan situs bersejarah</li>
                <li>Pemeliharaan dan restorasi berkala</li>
                <li>Pengawasan dan perlindungan dari kerusakan</li>
                <li>Program edukasi masyarakat</li>
                <li>Kerjasama dengan lembaga penelitian</li>
              </ul>
            </div>
            <div>
              <h2 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Aturan Kunjungan
              </h2>
              <div style={{ 
                background: '#fff3cd', 
                border: '1px solid #ffeaa7',
                borderRadius: '8px',
                padding: '1rem',
                marginBottom: '1rem'
              }}>
                <h4 style={{ color: '#856404', marginBottom: '0.5rem' }}>⚠️ Penting untuk Diperhatikan:</h4>
                <ul style={{ lineHeight: '1.8', paddingLeft: '20px', color: '#856404' }}>
                  <li>Wajib didampingi pemandu resmi</li>
                  <li>Dilarang menyentuh atau merusak artefak</li>
                  <li>Tidak boleh mengambil benda apapun</li>
                  <li>Fotografi dengan izin khusus</li>
                  <li>Menjaga kebersihan area situs</li>
                </ul>
              </div>
              <p style={{ lineHeight: '1.8', fontSize: '0.9rem', color: '#666' }}>
                Pelanggaran terhadap aturan dapat dikenakan sanksi sesuai 
                dengan peraturan perundang-undangan yang berlaku.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CagarBudaya;