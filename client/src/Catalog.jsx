// src/components/Catalog.jsx
import React, { useState } from 'react';
import { 
  ComputerDesktopIcon,
  DevicePhoneMobileIcon,
  CpuChipIcon,
  SpeakerWaveIcon,
  Squares2X2Icon,
  FunnelIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  StarIcon,
  ShoppingCartIcon,
  HeartIcon,
  FireIcon,
  BoltIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  ArrowsUpDownIcon,
  HomeIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { Link } from 'react-router-dom';
import Header from './components/Header';
import rog_laptop from './img/ROG Strix G16.jpg'



const Catalog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [filters, setFilters] = useState({
    priceRange: [0, 500000],
    brands: [],
    inStock: false,
    sale: false
  });

  const categories = [
    { id: 'pc', name: 'Игровые ПК', icon: ComputerDesktopIcon, count: 48 },
    { id: 'laptops', name: 'Ноутбуки', icon: DevicePhoneMobileIcon, count: 32 },
    { id: 'components', name: 'Компоненты', icon: CpuChipIcon, count: 156 },
    { id: 'peripherals', name: 'Периферия', icon: SpeakerWaveIcon, count: 89 },
    { id: 'accessories', name: 'Аксессуары', icon: Squares2X2Icon, count: 67 },
  ];

  const products = [
    {
      id: 1,
      name: 'ROG Strix G16',
      category: 'laptops',
      price: 159999,
      oldPrice: 189999,
      rating: 4.8,
      reviews: 42,
      image: rog_laptop,
      specs: ['Intel Core i9', 'RTX 4070', '32GB RAM', '1TB SSD'],
      badge: 'Хит продаж',
      badgeColor: 'bg-red-500'
    },
    {
      id: 2,
      name: 'ROG Zephyrus M16',
      category: 'laptops',
      price: 229999,
      oldPrice: null,
      rating: 4.9,
      reviews: 28,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop',
      specs: ['Intel Core i9', 'RTX 4090', '64GB RAM', '2TB SSD'],
      badge: 'Новинка',
      badgeColor: 'bg-green-500'
    },
    {
      id: 3,
      name: 'ROG Strix Scope II',
      category: 'peripherals',
      price: 15999,
      oldPrice: 19999,
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop',
      specs: ['Механическая', 'RGB подсветка', 'IP57', 'Hot-swap'],
      badge: 'Скидка',
      badgeColor: 'bg-blue-500'
    },
    {
      id: 4,
      name: 'ROG Chakram X',
      category: 'peripherals',
      price: 12999,
      oldPrice: null,
      rating: 4.6,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop',
      specs: ['Беспроводная', '36K DPI', '11 кнопок', 'Qi зарядка'],
      badge: null,
      badgeColor: ''
    },
    {
      id: 5,
      name: 'ROG Ryujin III',
      category: 'components',
      price: 24999,
      oldPrice: 29999,
      rating: 4.9,
      reviews: 73,
      image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=300&fit=crop',
      specs: ['360mm', 'LCD дисплей', '6 вентиляторов', 'ARGB'],
      badge: 'Лучшее',
      badgeColor: 'bg-purple-500'
    },
    {
      id: 6,
      name: 'ROG Thor 1200W',
      category: 'components',
      price: 34999,
      oldPrice: null,
      rating: 4.8,
      reviews: 47,
      image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=300&fit=crop',
      specs: ['1200W', '80+ Platinum', 'OLED дисплей', 'Full модульная'],
      badge: null,
      badgeColor: ''
    },
    {
      id: 7,
      name: 'ROG Delta S',
      category: 'peripherals',
      price: 21999,
      oldPrice: 24999,
      rating: 4.5,
      reviews: 112,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      specs: ['7.1 Surround', 'ESS DAC', 'AI шумоподавление', 'RGB'],
      badge: 'Выбор редакции',
      badgeColor: 'bg-yellow-500'
    },
    {
      id: 8,
      name: 'ROG Phone 8 Pro',
      category: 'accessories',
      price: 129999,
      oldPrice: 149999,
      rating: 4.9,
      reviews: 64,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
      specs: ['Snapdragon 8 Gen 3', '16GB RAM', '1TB', '165Hz AMOLED'],
      badge: 'Флагман',
      badgeColor: 'bg-orange-500'
    },
  ];

  const sortOptions = [
    { id: 'popular', name: 'По популярности' },
    { id: 'price-asc', name: 'По возрастанию цены' },
    { id: 'price-desc', name: 'По убыванию цены' },
    { id: 'rating', name: 'По рейтингу' },
    { id: 'new', name: 'Сначала новинки' },
  ];

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<StarIconSolid key={i} className="h-4 w-4 text-yellow-400" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<StarIconSolid key={i} className="h-4 w-4 text-yellow-400" />);
      } else {
        stars.push(<StarIcon key={i} className="h-4 w-4 text-gray-300" />);
      }
    }
    return stars;
  };

  const formatPrice = (price) => {
    return price.toLocaleString('ru-RU') + ' ₽';
  };

  return (
    <section className="py-12">
     
      <div className="container mx-auto px-4">
        {/* Заголовок и хлебные крошки */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Каталог техники ROG
          </h1>
          <div className="flex items-center text-gray-400">
            <Link to="/" className="hover:text-white transition-colors flex items-center">
              <HomeIcon className="h-4 w-4 mr-1" />
              Главная
            </Link>
            <ChevronDownIcon className="h-4 w-4 mx-2 rotate-270 text-gray-500" />
            <span className="text-white font-medium">Каталог</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Левая панель - фильтры */}
          <div className="lg:w-1/4">
            <div className="bg-gray-900 rounded-2xl p-6 sticky top-24">
              {/* Категории */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Squares2X2Icon className="h-5 w-5 mr-2 text-rog-red" />
                  Категории
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${selectedCategory === 'all' 
                      ? 'bg-rog-red text-white' 
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                  >
                    <div className="flex justify-between items-center">
                      <span>Все товары</span>
                      <span className="text-sm opacity-75">312</span>
                    </div>
                  </button>
                  
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all ${selectedCategory === category.id 
                        ? 'bg-rog-red text-white' 
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center">
                          <category.icon className="h-5 w-5 mr-3" />
                          {category.name}
                        </div>
                        <span className="text-sm opacity-75">{category.count}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Цена */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <FunnelIcon className="h-5 w-5 mr-2 text-rog-red" />
                  Цена, ₽
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">от {formatPrice(filters.priceRange[0])}</span>
                    <span className="text-gray-400">до {formatPrice(filters.priceRange[1])}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="500000"
                    value={filters.priceRange[0]}
                    onChange={(e) => setFilters({...filters, priceRange: [parseInt(e.target.value), filters.priceRange[1]]})}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <input
                    type="range"
                    min="0"
                    max="500000"
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters({...filters, priceRange: [filters.priceRange[0], parseInt(e.target.value)]})}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Быстрые фильтры */}
              <div className="space-y-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.inStock}
                    onChange={(e) => setFilters({...filters, inStock: e.target.checked})}
                    className="hidden"
                  />
                  <div className={`w-6 h-6 rounded border-2 flex items-center justify-center mr-3 ${filters.inStock ? 'bg-rog-red border-rog-red' : 'border-gray-600'}`}>
                    {filters.inStock && <CheckCircleIcon className="h-4 w-4 text-white" />}
                  </div>
                  <span className="text-gray-300">В наличии</span>
                  <ShieldCheckIcon className="h-4 w-4 ml-auto text-green-400" />
                </label>

                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.sale}
                    onChange={(e) => setFilters({...filters, sale: e.target.checked})}
                    className="hidden"
                  />
                  <div className={`w-6 h-6 rounded border-2 flex items-center justify-center mr-3 ${filters.sale ? 'bg-rog-red border-rog-red' : 'border-gray-600'}`}>
                    {filters.sale && <CheckCircleIcon className="h-4 w-4 text-white" />}
                  </div>
                  <span className="text-gray-300">Товары со скидкой</span>
                  <FireIcon className="h-4 w-4 ml-auto text-orange-400" />
                </label>
              </div>

              {/* Кнопка на главную */}
              <Link 
                to="/"
                className="w-full mt-8 px-4 py-3 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center"
              >
                <HomeIcon className="h-5 w-5 mr-2" />
                На главную
              </Link>

              {/* Сброс фильтров */}
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setFilters({
                    priceRange: [0, 500000],
                    brands: [],
                    inStock: false,
                    sale: false
                  });
                }}
                className="w-full mt-4 px-4 py-3 bg-rog-red/20 text-rog-red rounded-lg hover:bg-rog-red/30 transition-colors"
              >
                Сбросить фильтры
              </button>
            </div>
          </div>

          {/* Правая часть - товары */}
          <div className="lg:w-3/4">
            {/* Панель сортировки */}
            <div className="bg-gray-900 rounded-2xl p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center">
                  <span className="text-gray-400 mr-3">Сортировать:</span>
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-gray-800 text-white px-4 py-2 rounded-lg appearance-none pr-10 focus:outline-none focus:ring-2 focus:ring-rog-red"
                    >
                      {sortOptions.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.name}
                        </option>
                      ))}
                    </select>
                    <ArrowsUpDownIcon className="h-4 w-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-gray-400">
                    Показано: <span className="text-white font-medium">{products.length}</span> товаров
                  </div>
                  <div className="flex space-x-2">
                    
                  </div>
                </div>
              </div>
            </div>

            {/* Сетка товаров */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-gray-900 rounded-2xl overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-rog-red/20 group"
                >
                  {/* Бейдж */}
                  {product.badge && (
                    <div className={`absolute top-4 left-4 ${product.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full z-10`}>
                      {product.badge}
                    </div>
                  )}

                  {/* Изображение */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-800 to-black">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    
                    {/* Кнопки действий */}
                    <div className="absolute top-4 right-4 flex flex-col space-y-2">
                      <button className="p-2 bg-gray-900/80 backdrop-blur-sm rounded-full hover:bg-rog-red transition-colors">
                        <HeartIcon className="h-5 w-5 text-white" />
                      </button>
                      <button className="p-2 bg-gray-900/80 backdrop-blur-sm rounded-full hover:bg-rog-red transition-colors">
                        <ShoppingCartIcon className="h-5 w-5 text-white" />
                      </button>
                    </div>
                  </div>

                  {/* Информация о товаре */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <span className="text-sm text-gray-400">{categories.find(c => c.id === product.category)?.name}</span>
                        <h3 className="text-xl font-bold text-white mt-1 group-hover:text-rog-red transition-colors">
                          {product.name}
                        </h3>
                      </div>
                    </div>

                    {/* Рейтинг */}
                    <div className="flex items-center mb-4">
                      <div className="flex mr-2">
                        {renderStars(product.rating)}
                      </div>
                      <span className="text-gray-400 text-sm">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>

                    {/* Характеристики */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {product.specs.map((spec, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Цена и кнопка */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-white">
                          {formatPrice(product.price)}
                        </div>
                        {product.oldPrice && (
                          <div className="text-gray-400 line-through">
                            {formatPrice(product.oldPrice)}
                          </div>
                        )}
                      </div>
                      <button className="px-6 py-3 bg-rog-red text-white font-semibold rounded-lg hover:bg-red-700 transition-colors flex items-center">
                        <ShoppingCartIcon className="h-5 w-5 mr-2" />
                        В корзину
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Пагинация */}
            <div className="flex justify-center mt-12">
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-gray-900 text-gray-400 rounded-lg hover:bg-gray-800 hover:text-white transition-colors">
                  Назад
                </button>
                {[1, 2, 3, '...', 8].map((page, index) => (
                  <button
                    key={index}
                    className={`px-4 py-2 rounded-lg transition-colors ${page === 1 
                      ? 'bg-rog-red text-white' 
                      : 'bg-gray-900 text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                  >
                    {page}
                  </button>
                ))}
                <button className="px-4 py-2 bg-gray-900 text-gray-400 rounded-lg hover:bg-gray-800 hover:text-white transition-colors">
                  Вперед
                </button>
              </div>
            </div>

            {/* Баннер с кнопкой на главную */}
            <div className="mt-12 bg-gradient-to-r from-rog-red/20 to-blue-500/10 rounded-2xl p-8 border border-gray-800">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 flex items-center">
                    <BoltIcon className="h-6 w-6 mr-2 text-yellow-400" />
                    Нужна помощь с выбором?
                  </h3>
                  <p className="text-gray-300">
                    Вернитесь на главную страницу, чтобы узнать больше о наших услугах 
                  </p>
                </div>
                <div className="flex space-x-4 mt-4 md:mt-0">
                  <Link 
                    to="/"
                    className="px-6 py-3 bg-rog-red text-white font-bold rounded-lg hover:bg-red-700 transition-colors flex items-center"
                  >
                    <HomeIcon className="h-5 w-5 mr-3" />
                    На главную
                  </Link>
                  <button className="px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-400 transition-colors">
                    Консультация →
                  </button>
                </div>
              </div>
            </div>

            {/* Быстрая навигация */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link 
                to="/delivery" 
                className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Доставка
              </Link>
              <Link 
                to="/support" 
                className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Поддержка
              </Link>
              <Link 
                to="/community" 
                className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Сообщество
              </Link>
              <Link 
                to="/" 
                className="px-4 py-2 bg-rog-red text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                ← Вернуться на главную
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Catalog;