import React from 'react';
import { Link } from 'react-router-dom';
import WisataSlider from '../components/WisataSlider';

const Dashboard = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Wisata Merauke Papua</h1>
          <p>
            Jelajahi keanekaragaman hayati dan daya tarik wisata yang menakjubkan 
            di Merauke, gerbang timur Indonesia dengan keindahan alam Papua yang memukau
          </p>
          <Link to="/wisata" className="btn-primary">
            Mulai Jelajahi
          </Link>
        </div>
      </section>

      {/* Wisata Slider Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Destinasi Wisata Unggulan</h2>
          <WisataSlider />
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="section" style={{ backgroundColor: 'white' }}>
        <div className="container">
          <h2 className="section-title">Layanan Kami</h2>
          <div className="grid grid-3">
            <Link to="/wisata" className="card" style={{ textDecoration: 'none' }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #4a7c59 0%, #2c5530 100%)',
                height: '150px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ fontSize: '3rem' }}>🏞️</span>
              </div>
              <div className="card-content">
                <h3 className="card-title">Tempat Wisata</h3>
                <p className="card-description">
                  Temukan berbagai destinasi wisata alam yang menakjubkan dengan harga tiket terjangkau
                </p>
              </div>
            </Link>

            <Link to="/penginapan" className="card" style={{ textDecoration: 'none' }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #4a7c59 0%, #2c5530 100%)',
                height: '150px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ fontSize: '3rem' }}>🏨</span>
              </div>
              <div className="card-content">
                <h3 className="card-title">Penginapan</h3>
                <p className="card-description">
                  Pilihan akomodasi nyaman dari eco lodge hingga resort mewah
                </p>
              </div>
            </Link>

            <Link to="/kuliner" className="card" style={{ textDecoration: 'none' }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #4a7c59 0%, #2c5530 100%)',
                height: '150px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ fontSize: '3rem' }}>🍽️</span>
              </div>
              <div className="card-content">
                <h3 className="card-title">Kuliner Lokal</h3>
                <p className="card-description">
                  Nikmati cita rasa autentik Papua dengan berbagai hidangan tradisional
                </p>
              </div>
            </Link>

            <Link to="/budaya" className="card" style={{ textDecoration: 'none' }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #4a7c59 0%, #2c5530 100%)',
                height: '150px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ fontSize: '3rem' }}>🎭</span>
              </div>
              <div className="card-content">
                <h3 className="card-title">Budaya Lokal</h3>
                <p className="card-description">
                  Pelajari kekayaan budaya dan tradisi masyarakat Papua
                </p>
              </div>
            </Link>

            <Link to="/cagar-budaya" className="card" style={{ textDecoration: 'none' }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #4a7c59 0%, #2c5530 100%)',
                height: '150px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ fontSize: '3rem' }}>🏛️</span>
              </div>
              <div className="card-content">
                <h3 className="card-title">Cagar Budaya</h3>
                <p className="card-description">
                  Jelajahi situs bersejarah dan warisan budaya yang dilindungi
                </p>
              </div>
            </Link>

            <Link to="/peta" className="card" style={{ textDecoration: 'none' }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #4a7c59 0%, #2c5530 100%)',
                height: '150px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ fontSize: '3rem' }}>🗺️</span>
              </div>
              <div className="card-content">
                <h3 className="card-title">Peta Lokasi</h3>
                <p className="card-description">
                  Temukan lokasi semua destinasi dengan peta interaktif
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="section" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="grid grid-2">
            <div>
              <h2 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Tentang Wisata Merauke
              </h2>
              <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
                Merauke adalah kota paling timur Indonesia yang kaya akan keindahan alam dan budaya Papua. 
                Dengan Taman Nasional Wasur sebagai salah satu kawasan konservasi terpenting, 
                Merauke menawarkan pengalaman wisata yang tak terlupakan.
              </p>
              <p style={{ lineHeight: '1.8' }}>
                Kawasan ini menawarkan pengalaman ekowisata yang beragam mulai dari pantai eksotis, 
                savana luas, hutan mangrove, hingga keanekaragaman budaya lokal yang unik.
              </p>
            </div>
            <div>
              <h2 style={{ color: '#2c5530', marginBottom: '1rem' }}>
                Komitmen Pelestarian
              </h2>
              <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
                Kami berkomitmen untuk melestarikan keanekaragaman hayati dan budaya lokal Merauke 
                melalui pengembangan wisata yang berkelanjutan dan bertanggung jawab.
              </p>
              <p style={{ lineHeight: '1.8' }}>
                Setiap kunjungan Anda berkontribusi langsung pada upaya konservasi dan 
                pemberdayaan masyarakat lokal Papua di Merauke.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;