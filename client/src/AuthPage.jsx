import React, { useState } from 'react';
import { 
  UserCircleIcon, 
  LockClosedIcon, 
  EnvelopeIcon, 
  EyeIcon,
  EyeSlashIcon,
  ArrowRightIcon,
  KeyIcon 
} from '@heroicons/react/24/outline';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    username: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      // Логика входа
      console.log('Login attempt:', { email: formData.email, password: formData.password });
    } else {
      // Логика регистрации
      console.log('Register attempt:', formData);
    }
  };

  const deliveryOptions = [
    { time: '1-2 дня', cities: ['Москва и область', 'Санкт-Петербург'] },
    { time: '2-3 дня', cities: ['Крупные города РФ'] },
    { time: '3-7 дней', cities: ['Другие города РФ'] }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Заголовок */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            <span className="text-rog-red">ROG</span> Republic Of Gamers
          </h1>
          <p className="text-gray-400">Войдите в свою вселенную технологий</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Левая колонка - Форма */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-gray-700 p-8">
              {/* Переключатель Регистрация/Вход */}
              <div className="flex space-x-4 mb-8">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                    isLogin 
                      ? 'bg-rog-red text-white shadow-lg shadow-rog-red/20' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <KeyIcon className="h-5 w-5" />
                    <span>Вход</span>
                  </div>
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                    !isLogin 
                      ? 'bg-rog-red text-white shadow-lg shadow-rog-red/20' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <UserCircleIcon className="h-5 w-5" />
                    <span>Регистрация</span>
                  </div>
                </button>
              </div>

              {/* Форма */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {!isLogin && (
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <UserCircleIcon className="h-6 w-6 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="Имя пользователя"
                      className="w-full bg-gray-900 border border-gray-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-rog-red focus:ring-2 focus:ring-rog-red/20 transition-all"
                      required={!isLogin}
                    />
                  </div>
                )}

                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                    <EnvelopeIcon className="h-6 w-6 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-rog-red focus:ring-2 focus:ring-rog-red/20 transition-all"
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                    <LockClosedIcon className="h-6 w-6 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Пароль"
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl py-4 pl-12 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-rog-red focus:ring-2 focus:ring-rog-red/20 transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2"
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="h-6 w-6 text-gray-400 hover:text-white" />
                    ) : (
                      <EyeIcon className="h-6 w-6 text-gray-400 hover:text-white" />
                    )}
                  </button>
                </div>

                {!isLogin && (
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <LockClosedIcon className="h-6 w-6 text-gray-400" />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Подтвердите пароль"
                      className="w-full bg-gray-900 border border-gray-700 rounded-xl py-4 pl-12 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-rog-red focus:ring-2 focus:ring-rog-red/20 transition-all"
                      required={!isLogin}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2"
                    >
                      {showConfirmPassword ? (
                        <EyeSlashIcon className="h-6 w-6 text-gray-400 hover:text-white" />
                      ) : (
                        <EyeIcon className="h-6 w-6 text-gray-400 hover:text-white" />
                      )}
                    </button>
                  </div>
                )}

                {isLogin && (
                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <div className="relative">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="sr-only"
                        />
                        <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${rememberMe ? 'bg-rog-red border-rog-red' : 'bg-gray-800 border-gray-600'}`}>
                          {rememberMe && (
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                      </div>
                      <span className="text-gray-400">Запомнить меня</span>
                    </label>
                    <button type="button" className="text-rog-red hover:text-rog-red/80 text-sm font-medium transition-colors">
                      Забыли пароль?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-rog-red to-red-700 hover:from-red-600 hover:to-red-800 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:shadow-rog-red/20 transition-all duration-300 flex items-center justify-center space-x-3"
                >
                  <span>{isLogin ? 'Войти в систему' : 'Создать аккаунт'}</span>
                  <ArrowRightIcon className="h-5 w-5" />
                </button>

                {!isLogin && (
                  <p className="text-gray-500 text-sm text-center">
                    Нажимая "Создать аккаунт", вы соглашаетесь с нашими Условиями использования и Политикой конфиденциальности
                  </p>
                )}
              </form>

              {isLogin && (
                <div className="mt-8 pt-8 border-t border-gray-700">
                  <p className="text-center text-gray-500 mb-4">Или войдите с помощью</p>
                  <div className="flex space-x-4">
                    <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl transition-all flex items-center justify-center space-x-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      <span>Google</span>
                    </button>
                    <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl transition-all flex items-center justify-center space-x-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                      <span>Facebook</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Карточка помощи */}
            <div className="bg-gradient-to-r from-gray-800/50 to-transparent p-6 rounded-xl border-l-4 border-rog-red">
              <h3 className="text-xl font-bold text-white mb-2">Нужна помощь?</h3>
              <p className="text-gray-400 mb-4">
                Наши операторы помогут с регистрацией и ответят на все вопросы
              </p>
              <button className="bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-xl transition-all flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>Связаться с поддержкой</span>
              </button>
            </div>
          </div>

          {/* Правая колонка - Информация о доставке */}
          <div className="space-y-6">
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-gray-700 p-6">
              <h3 className="text-xl font-bold text-white mb-4">Преимущества аккаунта ROG</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-rog-red/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-rog-red" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-300">Персональные скидки и акции</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-rog-red/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-rog-red" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-300">Быстрая доставка от 1 дня</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-rog-red/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-rog-red" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-300">История заказов и статусы</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-rog-red/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-rog-red" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-300">Приоритетная поддержка 24/7</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-rog-red/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-rog-red" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-300">Доступ к эксклюзивному контенту</span>
                </li>
              </ul>
            </div>

            {/* Карта покрытия */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-gray-700 p-6">
              <h3 className="text-xl font-bold text-white mb-4">Карта покрытия</h3>
              <div className="space-y-3">
                {deliveryOptions.map((option, index) => (
                  <div key={index} className="bg-gray-900/50 rounded-xl p-4 border border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-green-500' : index === 1 ? 'bg-yellow-500' : 'bg-blue-500'}`}></div>
                        <span className="font-medium text-white">{option.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="radio" name="deliveryTime" className="w-4 h-4 text-rog-red" />
                        <span className="text-sm text-gray-400">Выбрать</span>
                      </div>
                    </div>
                    <div className="text-gray-400 text-sm">
                      {option.cities.map((city, i) => (
                        <div key={i} className="ml-2">• {city}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Футер */}
        <div className="mt-12 text-center">
          <button className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>На главную</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;