import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Wisata from './pages/Wisata';
import Penginapan from './pages/Penginapan';
import Kuliner from './pages/Kuliner';
import Budaya from './pages/Budaya';
import CagarBudaya from './pages/CagarBudaya';
import Peta from './pages/Peta';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/wisata" element={<Wisata />} />
          <Route path="/penginapan" element={<Penginapan />} />
          <Route path="/kuliner" element={<Kuliner />} />
          <Route path="/budaya" element={<Budaya />} />
          <Route path="/cagar-budaya" element={<CagarBudaya />} />
          <Route path="/peta" element={<Peta />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;