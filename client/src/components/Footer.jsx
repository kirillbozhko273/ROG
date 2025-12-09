// src/components/Footer.jsx
import React from 'react';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon,
  ShieldCheckIcon,
  QuestionMarkCircleIcon,
  BuildingOfficeIcon,
  UsersIcon,
  StarIcon,
  TruckIcon,
  WrenchIcon,
  ChatBubbleLeftRightIcon,
  BriefcaseIcon,
  PhotoIcon
} from '@heroicons/react/24/outline';

const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-gray-300 pt-12 pb-8 mt-16">
      <div className="container mx-auto px-4">
        
        {/* Контактная информация */}
        <div className="border-b border-gray-700 pb-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                <BuildingOfficeIcon className="h-6 w-6 mr-2 text-rog-red" />
                Республика Геймеров
              </h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <PhoneIcon className="h-5 w-5 mr-3 text-gray-400" />
                  <a href="tel:+74953254515" className="hover:text-white transition-colors">
                    +7 (495) 325-45-15
                  </a>
                </div>
                <div className="flex items-center">
                  <EnvelopeIcon className="h-5 w-5 mr-3 text-gray-400" />
                  <a href="mailto:sales@cooling.machine.ru" className="hover:text-white transition-colors">
                    sales@rog-tech.ru
                  </a>
                </div>
                <div className="flex items-start">
                  <MapPinIcon className="h-5 w-5 mr-3 text-gray-400 mt-1 flex-shrink-0" />
                  <span className="hover:text-white transition-colors">
                    г. Москва, ул. Вавилова, д.5, к.3, 5 этаж, офис 501
                  </span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-rog-red/20 to-transparent p-6 rounded-xl border border-gray-700">
              <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                <ShieldCheckIcon className="h-5 w-5 mr-2 text-rog-red" />
                Гарантия качества
              </h4>
              <p className="text-sm">
                Официальная гарантия на всю технику. Сервисные центры по всей России.
              </p>
            </div>
          </div>
        </div>

        {/* Основные ссылки */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Каталог */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 pb-2 border-b border-gray-700">Каталог</h4>
            <ul className="space-y-2">
              {['Игровые ПК', 'Ноутбуки', 'Компоненты', 'Периферия', 'Аксессуары'].map((item, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-white transition-colors hover:pl-2 duration-300 block py-1">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Компания */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 pb-2 border-b border-gray-700">Компания</h4>
            <ul className="space-y-2">
              {[
                { icon: UsersIcon, text: 'О нас' },
                { icon: BriefcaseIcon, text: 'Карьера' },
                { icon: StarIcon, text: 'Отзывы' },
                { icon: ChatBubbleLeftRightIcon, text: 'Блог' }
              ].map((item, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-white transition-colors flex items-center py-1">
                    <item.icon className="h-4 w-4 mr-2 text-gray-400" />
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Информация */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 pb-2 border-b border-gray-700">Информация</h4>
            <ul className="space-y-2">
              {[
                'Магазины',
                'Проекты',
                'События',
                'Партнерам',
                'Техподдержка'
              ].map((item, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-white transition-colors block py-1">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Помощь */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 pb-2 border-b border-gray-700">Помощь</h4>
            <ul className="space-y-2">
              {[
                { icon: QuestionMarkCircleIcon, text: 'FAQ' },
                { icon: TruckIcon, text: 'Доставка' },
                { icon: WrenchIcon, text: 'Гарантия' },
                { icon: ShieldCheckIcon, text: 'Возврат' }
              ].map((item, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-white transition-colors flex items-center py-1">
                    <item.icon className="h-4 w-4 mr-2 text-gray-400" />
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Копирайт и предупреждение */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <div className="flex items-center justify-center md:justify-start mb-2">
                <div className="h-8 w-8 bg-gradient-to-br from-rog-red to-red-800 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-sm font-bold text-white">ROG</span>
                </div>
                <span className="text-xl font-bold text-white">Republic Of Gamers</span>
              </div>
              <p className="text-sm text-gray-400">© {new Date().getFullYear()} Republic Of Gamers. Все права защищены.</p>
            </div>
            
            <div className="flex space-x-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                  <ShieldCheckIcon className="h-4 w-4 text-green-400" />
                </div>
                <span className="ml-2 text-sm">SSL защита</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                  <ShieldCheckIcon className="h-4 w-4 text-blue-400" />
                </div>
                <span className="ml-2 text-sm">Гарантия</span>
              </div>
            </div>
          </div>

          {/* Юридическое предупреждение */}
          <div className="bg-gray-800/50 rounded-lg p-4 mt-6">
            <div className="flex items-start mb-3">
              <PhotoIcon className="h-5 w-5 mr-3 text-gray-400 flex-shrink-0 mt-1" />
              <div>
                <p className="text-xs text-gray-400 mb-3">
                  На информационном ресурсе применяются рекомендательные технологии.
                </p>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Вся информация, размещенная на сайте (включая текстовые, графические, фотографические 
                  и видео материалы, дизайн и оформление) является объектом авторского права и интеллектуальной 
                  собственности. Защищена законодательством РФ и международными соглашениями об авторских правах.
                </p>
                <a href="#" className="text-rog-red hover:text-red-400 text-xs mt-2 inline-block">
                  Подробнее об авторских правах →
                </a>
              </div>
            </div>
        </div>
    </div>
</div>
    </footer>
  );
};

export default Footer;