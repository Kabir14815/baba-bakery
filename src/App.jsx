import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import Home from './pages/Home';
import Admin from './pages/Admin';
import OurStory from './pages/OurStory';
import Sustainability from './pages/Sustainability';
import Contact from './pages/Contact';

const App = () => {
  return (
    <ShopProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
    </ShopProvider>
  );
};

export default App;
