// src/components/Delivery.jsx
import React from 'react';
import { 
  TruckIcon,
  HomeIcon,
  CheckCircleIcon,
  MapPinIcon,
  CubeIcon,
  PaperAirplaneIcon,
  BuildingStorefrontIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import Header from './Header';

const Delivery = () => {
  const deliveryMethods = [
    {
      icon: TruckIcon,
      title: 'Курьерская доставка по городу',
      time: '1-2 дня',
      description: 'Доставка до двери в пределах города',
      features: ['Бесплатно от 15000 ₽', 'Трек номер', 'СМС уведомления']
    },
    {
      icon: CubeIcon,
      title: 'Доставка в пункты выдачи',
      time: '2-4 дня',
      description: 'Самовывоз из пунктов выдачи заказов',
      features: ['Более 5000 пунктов', 'Примерка одежды', 'Оплата при получении']
    },
    {
      icon: PaperAirplaneIcon,
      title: 'Доставка по всей стране',
      time: '3-7 дней',
      description: 'Доставка в любой город России',
      features: ['Безопасная упаковка', 'Страхование', 'Отслеживание']
    },
    {
      icon: BuildingStorefrontIcon,
      title: 'Самовывоз из наших магазинов',
      time: '1 час',
      description: 'Заберите заказ в наших магазинах',
      features: ['Примерка техники', 'Консультация', 'Нет оплаты доставки']
    }
  ];

  return (
    
    <section id="delivery" className="py-8 md:py-12">
     
      <div className="container mx-auto px-4">
        {/* Хлебные крошки */}
        <div className="mb-6 md:mb-8">
          <div className="flex items-center text-gray-400 text-sm">
            <Link to="/" className="hover:text-white transition-colors flex items-center">
              <HomeIcon className="h-4 w-4 mr-1" />
              Главная
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white font-medium">Доставка</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Основной контент */}
          <div className="lg:w-2/3">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center">
              <TruckIcon className="h-8 w-8 mr-3 text-white bg-rog-red p-2 rounded-xl" />
              Доставка
            </h1>
            
            <p className="text-lg text-gray-300 mb-8">
              Мы предлагаем несколько способов получения заказов:
            </p>

            {/* Методы доставки */}
            <div className="space-y-6 mb-10">
              {deliveryMethods.map((method, index) => (
                <div
                  key={index}
                  className="bg-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-rog-red transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Иконка и заголовок */}
                    <div className="flex items-center md:flex-col md:items-center md:w-1/4">
                      <div className="h-16 w-16 bg-rog-red/20 rounded-xl flex items-center justify-center mr-4 md:mr-0 md:mb-4">
                        <method.icon className="h-8 w-8 text-rog-red" />
                      </div>
                      <div className="md:text-center">
                        <h3 className="text-xl font-bold text-white mb-1">{method.title}</h3>
                        <div className="flex items-center text-rog-red font-semibold">
                          <span className="inline-flex items-center">
                            <TruckIcon className="h-4 w-4 mr-1" />
                            {method.time}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Описание и фичи */}
                    <div className="flex-1">
                      <p className="text-gray-300 mb-4">{method.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {method.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-gray-400">
                            <CheckCircleIcon className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Кнопка выбора */}
                    <div className="md:w-auto">
                      <button className="w-full md:w-auto px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-rog-red transition-colors font-medium">
                        Выбрать
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Баннер бесплатной доставки */}
            <div className="bg-gradient-to-r from-rog-red/20 to-blue-500/10 rounded-2xl p-6 md:p-8 border border-gray-700 mb-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-start">
                  <div className="h-12 w-12 bg-rog-red rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <TruckIcon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Бесплатная доставка</h3>
                    <p className="text-gray-300">
                      При заказе от 15 000 рублей доставка осуществляется бесплатно!
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="text-3xl font-bold text-white mb-2">15 000 ₽</div>
                  <Link 
                    to="/catalog" 
                    className="px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Перейти в каталог
                  </Link>
                </div>
              </div>
            </div>

            {/* Дополнительная информация */}
            <div className="bg-gray-900 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Важная информация</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-white mb-2">Сроки доставки</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start">
                      <CheckCircleIcon className="h-4 w-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                      <span>Сроки указаны в рабочих днях</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircleIcon className="h-4 w-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                      <span>Отслеживание заказа доступно после отправки</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircleIcon className="h-4 w-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                      <span>В праздничные дни сроки могут увеличиться</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-white mb-2">Оплата</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start">
                      <CheckCircleIcon className="h-4 w-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                      <span>Оплата картой онлайн</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircleIcon className="h-4 w-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                      <span>Наличными курьеру</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircleIcon className="h-4 w-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                      <span>Безналичный расчет для юр. лиц</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Боковая панель */}
          <div className="lg:w-1/3">
            <div className="bg-gray-900 rounded-2xl p-6 sticky top-24">
              <h3 className="text-xl font-bold text-white mb-4">Карта покрытия</h3>
              
              <div className="mb-6 p-4 bg-gray-800 rounded-lg">
                <div className="flex items-center mb-3">
                  <MapPinIcon className="h-5 w-5 text-rog-red mr-2" />
                  <span className="font-medium text-white">Зона доставки</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Москва и область</span>
                    <span className="text-green-400 font-medium">1-2 дня</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Санкт-Петербург</span>
                    <span className="text-yellow-400 font-medium">2-3 дня</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Другие города РФ</span>
                    <span className="text-blue-400 font-medium">3-7 дней</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-white mb-3">Калькулятор доставки</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Город доставки</label>
                    <select className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-rog-red">
                      <option>Москва</option>
                      <option>Санкт-Петербург</option>
                      <option>Новосибирск</option>
                      <option>Екатеринбург</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Сумма заказа</label>
                    <input 
                      type="number" 
                      placeholder="Введите сумму"
                      className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-rog-red"
                    />
                  </div>
                  <button className="w-full px-4 py-3 bg-rog-red text-white rounded-lg hover:bg-red-700 transition-colors">
                    Рассчитать стоимость
                  </button>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-blue-500/10 to-transparent border border-blue-500/30 rounded-lg mb-6">
                <h4 className="font-semibold text-white mb-2">Нужна помощь?</h4>
                <p className="text-sm text-gray-300 mb-3">
                  Наши операторы помогут с выбором способа доставки
                </p>
                <Link 
                  to="/support"
                  className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors block text-center"
                >
                  Связаться с поддержкой
                </Link>
              </div>

              <Link 
                to="/"
                className="w-full px-4 py-3 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center"
              >
                <HomeIcon className="h-5 w-5 mr-2" />
                На главную
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Delivery;