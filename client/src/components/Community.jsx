import React from 'react';
import { 
  ChatBubbleLeftRightIcon, 
  StarIcon, 
  CalendarDaysIcon,
  UserGroupIcon 
} from '@heroicons/react/24/outline';
import Header from './Header';

const Community = () => {
  const stats = [
    { number: '25K+', label: 'Участников' },
    { number: '5K+', label: 'Обзоров' },
    { number: '120+', label: 'Мероприятий' },
  ];

  const features = [
    {
      icon: ChatBubbleLeftRightIcon,
      title: 'Форум',
      description: 'Обсуждайте технологии, задавайте вопросы, делитесь опытом.',
    },
    {
      icon: StarIcon,
      title: 'Экспертные обзоры',
      description: 'Читайте и пишите обзоры на технику, помогайте другим с выбором.',
    },
    {
      icon: CalendarDaysIcon,
      title: 'Мероприятия',
      description: 'Участвуйте в онлайн-встречах, презентациях и конкурсах.',
    },
  ];

  return (
    <section id="community" className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 flex items-center">
          <UserGroupIcon className="h-8 w-8 mr-3 text-white bg-rog-red p-2 rounded-xl" />
          Сообщество
        </h2>
        
        <div className="section-card">
          <p className="text-gray-600 text-lg mb-8">
            Присоединяйтесь к нашему сообществу любителей технологий!
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-2xl text-center hover:scale-105 transition-transform"
              >
                <div className="text-5xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-2xl text-center hover:shadow-xl transition-all duration-300 hover:border-rog-red hover:border-2"
              >
                <div className="icon-container mx-auto">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;