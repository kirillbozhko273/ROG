// src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden mb-12 bg-gradient-to-r from-gray-900 via-black to-gray-900">
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Анимированные элементы */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-rog-red/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-3/4 left-1/2 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 w-full max-w-6xl mx-auto">
        <div className="flex justify-center mb-6 md:mb-8">
          <div className="h-24 w-24 md:h-32 md:w-32 bg-gradient-to-br from-rog-red to-red-800 rounded-2xl flex items-center justify-center shadow-2xl">
            <span className="text-4xl md:text-5xl font-bold text-white">ROG</span>
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 drop-shadow-2xl leading-tight">
          Republic Of Gamers
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-gray-200 max-w-3xl mx-auto drop-shadow-lg mb-6 md:mb-8 px-4">
          Ваш мир технологий и инноваций. Откройте для себя лучшее в игровом оборудовании
        </p>
        
        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          <Link 
            to="/catalog" 
            className="px-6 py-3 md:px-8 md:py-3 bg-rog-red text-white font-semibold rounded-lg hover:bg-red-700 transition-colors shadow-lg text-sm md:text-base"
          >
            Смотреть товары
          </Link>
          <Link
            to="/support"
            className="px-6 py-3 md:px-8 md:py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors text-sm md:text-base"
          >
            Поддержка
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;