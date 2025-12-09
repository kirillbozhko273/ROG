// src/components/Support.jsx
import React, { useState } from 'react';
import { 
  PhoneIcon, 
  ChatBubbleLeftIcon, 
  EnvelopeIcon,
  LifebuoyIcon,
  QuestionMarkCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const Support = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const faqItems = [
    {
      question: 'Как оформить возврат товара?',
      answer: 'Возврат возможен в течение 14 дней с момента покупки при сохранении товарного вида и упаковки. Для оформления возврата обратитесь в службу поддержки или заполните форму в личном кабинете.'
    },
    {
      question: 'Как узнать статус моего заказа?',
      answer: 'Вы можете отслеживать статус заказа в личном кабинете на нашем сайте или по номеру заказа в разделе "Доставка". Также вы получите SMS и email уведомления об изменениях статуса.'
    }
  ];

  const supportOptions = [
    {
      icon: PhoneIcon,
      title: 'Телефонная поддержка',
      contact: '8-800-555-35-35',
      schedule: 'Ежедневно с 9:00 до 21:00',
      description: 'Звонок по России бесплатный'
    },
    {
      icon: ChatBubbleLeftIcon,
      title: 'Онлайн-чат',
      contact: 'Быстрые ответы в реальном времени',
      schedule: 'Круглосуточно',
      description: 'Ответ в течение 2-5 минут'
    },
    {
      icon: EnvelopeIcon,
      title: 'Электронная почта',
      contact: 'support@technomir.ru',
      schedule: 'Ответ в течение 24 часов',
      description: 'Для сложных технических вопросов'
    }
  ];

  return (
    <section id="support" className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Хлебные крошки */}
        <div className="mb-6 md:mb-8">
          <div className="flex items-center text-gray-400 text-sm">
            <Link to="/" className="hover:text-white transition-colors">Главная</Link>
            <span className="mx-2">/</span>
            <span className="text-white font-medium">Поддержка</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Основной контент */}
          <div className="lg:w-2/3">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 flex items-center">
              <LifebuoyIcon className="h-8 w-8 mr-3 text-white bg-rog-red p-2 rounded-xl" />
              Служба поддержки
            </h1>
            
            <div className="bg-gray-900 rounded-2xl p-6 md:p-8 mb-8">
              <p className="text-lg text-gray-300 mb-8">
                Наша служба поддержки всегда готова помочь вам! Выберите удобный способ связи.
              </p>

              {/* Карточки поддержки */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {supportOptions.map((option, index) => (
                  <div
                    key={index}
                    className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-rog-red transition-all duration-300 hover:transform hover:-translate-y-1"
                  >
                    <div className="flex items-center mb-4">
                      <div className="h-12 w-12 bg-rog-red/20 rounded-lg flex items-center justify-center mr-4">
                        <option.icon className="h-6 w-6 text-rog-red" />
                      </div>
                      <h3 className="text-xl font-bold text-white">{option.title}</h3>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-lg font-semibold text-white mb-1">{option.contact}</p>
                        <div className="flex items-center text-gray-400">
                          <ClockIcon className="h-4 w-4 mr-2" />
                          <span className="text-sm">{option.schedule}</span>
                        </div>
                      </div>
                      <p className="text-gray-400 text-sm">{option.description}</p>
                    </div>
                    
                    <button className="w-full mt-4 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-rog-red transition-colors">
                      Связаться
                    </button>
                  </div>
                ))}
              </div>

              {/* FAQ */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <QuestionMarkCircleIcon className="h-6 w-6 mr-3 text-rog-red" />
                  Часто задаваемые вопросы
                </h3>
                
                <div className="space-y-4">
                  {faqItems.map((item, index) => (
                    <div
                      key={index}
                      className="border border-gray-700 rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                        className="w-full text-left p-5 bg-gray-800 hover:bg-gray-750 transition-colors flex justify-between items-center"
                      >
                        <span className="text-lg font-medium text-white">{item.question}</span>
                        <span className={`transform transition-transform ${activeFaq === index ? 'rotate-180' : ''}`}>
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </span>
                      </button>
                      
                      {activeFaq === index && (
                        <div className="p-5 bg-gray-850 border-t border-gray-700 animate-fadeIn">
                          <p className="text-gray-300 leading-relaxed">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Боковая панель */}
          <div className="lg:w-1/3">
            <div className="bg-gray-900 rounded-2xl p-6 sticky top-24">
              <h3 className="text-xl font-bold text-white mb-4">Быстрая помощь</h3>
              
              <div className="space-y-4 mb-8">
                <div className="p-4 bg-gray-800 rounded-lg">
                  <h4 className="font-semibold text-white mb-2">Полезные ссылки</h4>
                  <ul className="space-y-2">
                    <li>
                      <Link to="/delivery" className="text-gray-300 hover:text-white transition-colors">
                        Условия доставки
                      </Link>
                    </li>
                    <li>
                      <Link to="/catalog" className="text-gray-300 hover:text-white transition-colors">
                        Каталог товаров
                      </Link>
                    </li>
                    <li>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors">
                        Документация
                      </a>
                    </li>
                  </ul>
                </div>
                
                <div className="p-4 bg-gradient-to-r from-rog-red/20 to-transparent border border-rog-red/30 rounded-lg">
                  <h4 className="font-semibold text-white mb-2">Экстренная помощь</h4>
                  <p className="text-sm text-gray-300 mb-3">
                    Если ваш товар не работает, свяжитесь с нами немедленно
                  </p>
                  <button className="w-full px-4 py-2 bg-rog-red text-white rounded-lg hover:bg-red-700 transition-colors">
                    Экстренная связь
                  </button>
                </div>
              </div>

              <Link 
                to="/"
                className="w-full px-4 py-3 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center"
              >
                <span>На главную</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Support;