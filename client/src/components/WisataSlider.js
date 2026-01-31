import React, { useState, useEffect } from 'react';
import axios from 'axios';

const WisataSlider = () => {
  const [wisataList, setWisataList] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    fetchWisata();
  }, []);

  const fetchWisata = async () => {
    try {
      const response = await axios.get('/api/wisata');
      setWisataList(response.data);
    } catch (error) {
      console.error('Error fetching wisata:', error);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % wisataList.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + wisataList.length) % wisataList.length);
  };

  useEffect(() => {
    if (wisataList.length > 0) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % wisataList.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [wisataList.length]);

  if (wisataList.length === 0) return <div>Loading...</div>;

  return (
    <div className="slider-container">
      <div className="slider">
        {wisataList.map((wisata, index) => (
          <div
            key={wisata.id}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${wisata.gambar})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundColor: '#4a7c59',
              height: '400px',
              display: index === currentSlide ? 'flex' : 'none',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              textAlign: 'center',
              borderRadius: '15px'
            }}
          >
            <div className="slide-content">
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{wisata.nama}</h3>
              <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>{wisata.deskripsi}</p>
              <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                Tiket Masuk: Rp {wisata.harga_tiket.toLocaleString('id-ID')}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="slider-controls">
        <button onClick={prevSlide} className="slider-btn prev">‹</button>
        <button onClick={nextSlide} className="slider-btn next">›</button>
      </div>
      
      <div className="slider-dots">
        {wisataList.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
      
      <style jsx>{`
        .slider-container {
          position: relative;
          margin: 2rem 0;
        }
        
        .slider-controls {
          position: absolute;
          top: 50%;
          width: 100%;
          display: flex;
          justify-content: space-between;
          padding: 0 20px;
          transform: translateY(-50%);
        }
        
        .slider-btn {
          background: rgba(255,255,255,0.3);
          border: none;
          color: white;
          font-size: 2rem;
          padding: 10px 15px;
          border-radius: 50%;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        
        .slider-btn:hover {
          background: rgba(255,255,255,0.5);
        }
        
        .slider-dots {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 20px;
        }
        
        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: none;
          background: #ccc;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        
        .dot.active {
          background: #4a7c59;
        }
      `}</style>
    </div>
  );
};

export default WisataSlider;