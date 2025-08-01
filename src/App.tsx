import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Culture from './pages/Culture';
import Jobs from './pages/Jobs';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/culture" element={<Culture />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/businesses" element={<div className="py-20 text-center font-thai">ธุรกิจท้องถิ่น - กำลังพัฒนา</div>} />
            <Route path="/pricing" element={<div className="py-20 text-center font-thai">ราคาสินค้า - กำลังพัฒนา</div>} />
            <Route path="/map" element={<div className="py-20 text-center font-thai">แผนที่ - กำลังพัฒนา</div>} />
            <Route path="/profile" element={<div className="py-20 text-center font-thai">โปรไฟล์ - กำลังพัฒนา</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
