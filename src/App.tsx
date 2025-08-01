
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Layout/Navbar'
import Footer from './components/Layout/Footer'
import Home from './pages/Home'
import Culture from './pages/Culture'
import Jobs from './pages/Jobs'
import Businesses from './pages/Businesses'
import Map from './pages/Map'
import Learning from './pages/Learning'
import Community from './pages/Community'
import Pricing from './pages/Pricing'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/culture" element={<Culture />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/businesses" element={<Businesses />} />
            <Route path="/map" element={<Map />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/community" element={<Community />} />
            <Route path="/pricing" element={<Pricing />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
