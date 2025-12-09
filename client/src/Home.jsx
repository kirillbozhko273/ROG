import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Devices from './components/Devices';
import Delivery from './components/Delivery';
import Community from './components/Community';
import Support from './components/Support';
import Footer from './components/Footer';

function Home() {
  return (
    <div className="min-h-screen bg-black">
    
      <main>
        <Hero />
        <div className="container mx-auto px-4 space-y-16 pb-16">
          <Devices />
          <Delivery />
          <Community />
          <Support />
        </div>
      </main>
      
    </div>
  );
}

export default Home;