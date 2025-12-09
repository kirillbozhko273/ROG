// src/components/Header.jsx
import React, { useState } from 'react';
import { 
  MagnifyingGlassIcon, 
  ShoppingCartIcon,
  DevicePhoneMobileIcon,
  TruckIcon,
  UserGroupIcon,
  LifebuoyIcon,
  Bars3Icon,
  XMarkIcon,
  Squares2X2Icon,
  HomeIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';
import { NavLink } from 'react-router-dom';

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Главная', icon: HomeIcon, path: '/' },
    { id: 'catalog', label: 'Каталог', icon: Squares2X2Icon, path: '/catalog' },
    { id: 'delivery', label: 'Доставка', icon: TruckIcon, path: '/delivery' },
    { id: 'community', label: 'Сообщество', icon: UserGroupIcon, path: '/community' },
    { id: 'support', label: 'Поддержка', icon: LifebuoyIcon, path: '/support' },
  ];

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-black text-white shadow-2xl py-3">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between min-h-[60px]">
          {/* Логотип */}
          <NavLink 
            to="/" 
            className="flex items-center space-x-3 min-w-0 flex-shrink-0" 
            onClick={handleMenuClose}
          >
            <div className="h-10 w-10 bg-rog-red rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-lg font-bold text-white">ROG</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xl font-bold text-white truncate">Republic Of Gamers</span>
            </div>
          </NavLink>

          {/* Навигация для десктопа */}
          <nav className="hidden md:flex items-center space-x-1 flex-1 justify-center">
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) => 
                  `flex items-center px-3 py-2 rounded-lg font-medium transition-all duration-300 whitespace-nowrap ${
                    isActive 
                      ? 'bg-rog-red text-white shadow-lg' 
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`
                }
                onClick={handleMenuClose}
              >
                <item.icon className="h-5 w-5 mr-2 flex-shrink-0" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Правая часть */}
          <div className="flex items-center space-x-2 flex-shrink-0">
            {/* Поиск */}
            <div className="relative">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <MagnifyingGlassIcon className="h-5 w-5" />
              </button>
              
              {isSearchOpen && (
                <div className="absolute top-full right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl p-2 animate-fadeIn">
                  <div className="flex">
                    <input
                      type="text"
                      placeholder="Поиск товаров..."
                      className="flex-1 px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-rog-red text-sm"
                    />
                    <button className="ml-2 px-3 py-2 bg-rog-red text-white rounded-lg hover:bg-red-700 transition-colors">
                      <MagnifyingGlassIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Регистрация/Авторизация */}
            <NavLink
              to="/auth"
              className="hidden md:flex items-center px-3 py-2 rounded-lg font-medium transition-all duration-300 text-gray-300 hover:bg-white/10 hover:text-white whitespace-nowrap"
              onClick={handleMenuClose}
            >
              <UserCircleIcon className="h-5 w-5 mr-2 flex-shrink-0" />
              Регистрация/Авторизация
            </NavLink>

            {/* Корзина */}
            <button className="relative p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
              <ShoppingCartIcon className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-rog-red text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </button>

            {/* Мобильное меню */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-5 w-5" />
              ) : (
                <Bars3Icon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Мобильное меню */}
        {isMenuOpen && (
          <div className="md:hidden mt-3 pb-3 animate-fadeIn border-t border-gray-800 pt-3">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) => 
                    `flex items-center px-4 py-3 rounded-lg transition-all ${
                      isActive 
                        ? 'bg-rog-red text-white' 
                        : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }`
                  }
                  onClick={handleMenuClose}
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  {item.label}
                </NavLink>
              ))}
              {/* Мобильная кнопка авторизации */}
              <NavLink
                to="/auth"
                className={({ isActive }) => 
                  `flex items-center px-4 py-3 rounded-lg transition-all ${
                    isActive 
                      ? 'bg-rog-red text-white' 
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`
                }
                onClick={handleMenuClose}
              >
                <UserCircleIcon className="h-5 w-5 mr-3" />
                Регистрация/Авторизация
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;