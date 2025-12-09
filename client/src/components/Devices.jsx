// src/components/Devices.jsx
import React from 'react';
import { 
  ComputerDesktopIcon, 
  DevicePhoneMobileIcon,
  SpeakerWaveIcon 
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const Devices = () => {
  const devices = [
    {
      icon: ComputerDesktopIcon,
      title: 'Игровые ПК и ноутбуки',
      description: 'Мощные игровые системы с топовыми компонентами. Конфигураторы для индивидуальной сборки.',
      link: '/catalog?category=pc'
    },
    {
      icon: SpeakerWaveIcon,
      title: 'Периферия и аксессуары',
      description: 'Механические клавиатуры, игровые мыши, наушники и другие гаджеты для полного погружения.',
      link: '/catalog?category=peripherals'
    },
    {
      icon: DevicePhoneMobileIcon,
      title: 'Компоненты и апгрейд',
      description: 'Видеокарты, процессоры, материнские платы и все для сборки и обновления вашей системы.',
      link: '/catalog?category=components'
    },
  ];

  return (
    <section id="devices" className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 flex items-center">
          <DevicePhoneMobileIcon className="h-8 w-8 mr-3 text-white bg-rog-red p-2 rounded-xl" />
          Игровые устройства
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {devices.map((device, index) => (
            <div
              key={index}
              className="section-card card-hover group"
            >
              <div className="icon-container group-hover:scale-110 transition-transform duration-300">
                <device.icon className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-rog-red transition-colors">
                {device.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {device.description}
              </p>
              <div className="mt-6">
                <Link 
                  to={device.link}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-rog-red hover:text-white transition-colors inline-block"
                >
                  Смотреть каталог →
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        {/* Кнопка перехода ко всему каталогу */}
        <div className="text-center mt-12">
          <Link 
            to="/catalog" 
            className="inline-flex items-center px-8 py-3 bg-rog-red text-white font-semibold rounded-lg hover:bg-red-700 transition-colors shadow-lg text-lg"
          >
            <span>Перейти ко всему каталогу</span>
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Devices;