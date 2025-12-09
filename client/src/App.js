// src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './Home.jsx';
import Catalog from './Catalog.jsx';
import Delivery from './components/Delivery';
import Community from './components/Community';
import Support from './components/Support';
import Footer from './components/Footer';
import AuthPage from'./AuthPage.jsx'

function App() {
  return (
    <div className="min-h-screen bg-black">
      <main>
        <Header></Header>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/community" element={<Community />} />
          <Route path="/support" element={<Support />} />
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;