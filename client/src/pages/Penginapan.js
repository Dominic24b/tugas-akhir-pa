import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Penginapan = () => {
  const [penginapanList, setPenginapanList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPenginapan();
  }, []);

  const fetchPenginapan = async () => {
    try {
      const response = await axios.get('/api/penginapan');
      setPenginapanList(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching penginapan:', error);
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} style={{ color: '#ffd700' }}>★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" style={{ color: '#ffd700' }}>☆</span>);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} style={{ color: '#ddd' }}>★</span>);
    }
    
    return stars;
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
            Penginapan di Merauke Papua
          </h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Temukan akomodasi nyaman untuk pengalaman wisata yang tak terlupakan di Merauke
          </p>
        </div>
      </section>

      {/* Penginapan Grid */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {penginapanList.map((penginapan) => (
              <div key={penginapan.id} className="card">
                <img 
                  src={penginapan.gambar} 
                  alt={penginapan.nama}
                  onError={(e) => {
                    e.target.src = '/images/placeholder-image.svg';
                  }}
                />
                <div className="card-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                    <h3 className="card-title">{penginapan.nama}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      {renderStars(penginapan.rating)}
                      <span style={{ fontSize: '0.9rem', color: '#666', marginLeft: '5px' }}>
                        ({penginapan.rating})
                      </span>
                    </div>
                  </div>
                  
                  <p className="card-description" style={{ marginBottom: '1rem' }}>
                    {penginapan.deskripsi}
                  </p>
                  
                  {penginapan.alamat && (
                    <div style={{ 
                      fontSize: '0.9rem', 
                      color: '#666',
                      marginBottom: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}>
                      <span>📍</span>
                      <span>{penginapan.alamat}</span>
                    </div>
                  )}
                  
                  {penginapan.tipe && (
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#4a7c59',
                      marginBottom: '1rem',
                      fontWeight: '500'
                    }}>
                      🏨 {penginapan.tipe}
                    </div>
                  )}
                  
                  <div style={{ marginBottom: '1rem' }}>
                    <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: '#2c5530' }}>
                      Fasilitas:
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                      {penginapan.fasilitas.map((fasilitas, index) => (
                        <span 
                          key={index}
                          style={{
                            background: '#e8f5e8',
                            color: '#2c5530',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '0.8rem'
                          }}
                        >
                          {fasilitas}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div>
                      <div className="price" style={{ fontSize: '1.2rem' }}>
                        Rp {penginapan.harga_per_malam.toLocaleString('id-ID')}
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>
                        per malam
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button 
                      className="btn-primary"
                      style={{ padding: '8px 12px', fontSize: '0.8rem', flex: '1', minWidth: '80px' }}
                      onClick={() => {
                        window.location.href = `/peta?lat=${penginapan.lokasi.lat}&lng=${penginapan.lokasi.lng}&name=${penginapan.nama}`;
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
                        const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${penginapan.lokasi.lat},${penginapan.lokasi.lng}&travelmode=driving`;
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
                        background: '#28a745',
                        flex: '1',
                        minWidth: '80px'
                      }}
                      onClick={() => {
                        alert(`Booking ${penginapan.nama} - Fitur booking akan segera tersedia!`);
                      }}
                    >
                      📞 Book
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
          <div className="grid grid-3">
            <div>
              <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Kebijakan Check-in/Check-out
              </h3>
              <ul style={{ lineHeight: '1.8', paddingLeft: '20px' }}>
                <li>Check-in: 14:00 WITA</li>
                <li>Check-out: 12:00 WITA</li>
                <li>Late check-out tersedia (biaya tambahan)</li>
                <li>Early check-in berdasarkan ketersediaan</li>
              </ul>
            </div>
            <div>
              <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Fasilitas Umum
              </h3>
              <ul style={{ lineHeight: '1.8', paddingLeft: '20px' }}>
                <li>WiFi gratis di area umum</li>
                <li>Parkir gratis</li>
                <li>Layanan laundry</li>
                <li>Tour guide lokal</li>
                <li>Penyewaan peralatan outdoor</li>
              </ul>
            </div>
            <div>
              <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Kebijakan Pembatalan
              </h3>
              <ul style={{ lineHeight: '1.8', paddingLeft: '20px' }}>
                <li>Pembatalan gratis 24 jam sebelumnya</li>
                <li>Pembatalan mendadak dikenakan biaya</li>
                <li>Refund 100% untuk force majeure</li>
                <li>Reschedule maksimal 2x</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Penginapan;