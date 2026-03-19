import { useState } from 'react';
import { 
  Sparkles, 
  Truck, 
  Wrench, 
  CheckCircle, 
  Phone, 
  Clock, 
  ShieldCheck, 
  Star, 
  Menu, 
  X,
  ChevronRight,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const services = [
  {
    id: 'cleaning',
    title: 'Профессиональный клининг',
    description: 'Уборка квартир, офисов и домов любой сложности. Используем гипоаллергенные средства.',
    icon: <Sparkles className="w-8 h-8 text-blue-500" />,
    price: 'от 2500 ₽',
    features: ['Генеральная уборка', 'Мойка окон', 'Химчистка мебели', 'Уборка после ремонта']
  },
  {
    id: 'moving',
    title: 'Бережные переезды',
    description: 'Организуем квартирный или офисный переезд "под ключ". Сборка и разборка мебели.',
    icon: <Truck className="w-8 h-8 text-green-500" />,
    price: 'от 3000 ₽',
    features: ['Грузчики', 'Упаковка вещей', 'Перевозка пианино', 'Межгород']
  },
  {
    id: 'handyman',
    title: 'Мастер на час',
    description: 'Бытовое обслуживание: сантехника, электрика, мелкий ремонт и установка техники.',
    icon: <Wrench className="w-8 h-8 text-orange-500" />,
    price: 'от 1000 ₽',
    features: ['Сантехника', 'Электрика', 'Сборка мебели', 'Навеска полок/ТВ']
  }
];

const testimonials = [
  { name: 'Анна С.', role: 'Заказывала клининг', text: 'Квартира просто сияет! Очень вежливые сотрудники и качественные средства. Буду обращаться еще.' },
  { name: 'Сергей В.', role: 'Квартирный переезд', text: 'Переехали за один день без потерь. Ребята очень аккуратно упаковали хрупкую технику. Рекомендую!' },
  { name: 'Елена К.', role: 'Услуги мастера', text: 'Мастер приехал вовремя, быстро починил кран и повесил люстру. Все инструменты были с собой.' }
];

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ЧистыйДом
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center font-medium">
              <a href="#services" className="hover:text-blue-600 transition">Услуги</a>
              <a href="#about" className="hover:text-blue-600 transition">О нас</a>
              <a href="#reviews" className="hover:text-blue-600 transition">Отзывы</a>
              <a href="#contacts" className="hover:text-blue-600 transition">Контакты</a>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                Заказать звонок
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white border-b border-slate-200 absolute w-full px-4 py-6"
            >
              <div className="flex flex-col space-y-4">
                <a href="#services" onClick={() => setIsMenuOpen(false)}>Услуги</a>
                <a href="#about" onClick={() => setIsMenuOpen(false)}>О нас</a>
                <a href="#reviews" onClick={() => setIsMenuOpen(false)}>Отзывы</a>
                <a href="#contacts" onClick={() => setIsMenuOpen(false)}>Контакты</a>
                <button className="bg-blue-600 text-white px-6 py-3 rounded-xl">Заказать звонок</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex items-center gap-12">
            <div className="lg:w-1/2 space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
                  Работаем 24/7 в Москве и МО
                </span>
                <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight">
                  Ваш комфорт — <br />
                  <span className="text-blue-600">наша забота!</span>
                </h1>
                <p className="mt-6 text-xl text-slate-600 leading-relaxed max-w-xl">
                  Клининг, переезды и любые бытовые услуги в одном месте. Гарантия качества, страхование имущества и вежливый персонал.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                  <button className="px-8 py-4 bg-blue-600 text-white rounded-2xl text-lg font-semibold hover:bg-blue-700 transition shadow-xl shadow-blue-200 flex items-center justify-center">
                    Оставить заявку <ChevronRight className="ml-2 w-5 h-5" />
                  </button>
                  <div className="flex items-center gap-4 px-4 py-2 bg-white rounded-2xl border border-slate-200">
                    <div className="bg-green-100 p-2 rounded-full">
                      <Phone className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Позвоните нам</p>
                      <p className="font-bold">+7 (495) 000-00-00</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div className="lg:w-1/2 mt-12 lg:mt-0 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative z-10"
              >
                <img 
                  src="https://images.unsplash.com/photo-1581578731522-421712792621?auto=format&fit=crop&q=80&w=1000" 
                  alt="Service" 
                  className="rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-100">
                  <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                    <Star className="text-white fill-current" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">4.9/5</p>
                    <p className="text-sm text-slate-500">Рейтинг в Яндекс.Услугах</p>
                  </div>
                </div>
              </motion.div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-6">Наши Услуги</h2>
            <p className="text-slate-600 text-lg">Выбирайте то, что нужно именно вам. Мы гарантируем профессиональный подход в каждой категории.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <motion.div 
                key={service.id}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl transition duration-300"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6">{service.description}</p>
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                  <span className="text-xl font-bold text-blue-600 uppercase tracking-tight">{service.price}</span>
                  <button className="text-blue-600 font-semibold flex items-center hover:gap-2 transition-all">
                    Заказать <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex items-center gap-16">
            <div className="lg:w-1/2 grid grid-cols-2 gap-6">
              <div className="p-8 bg-blue-600 rounded-3xl text-white space-y-4">
                <ShieldCheck className="w-12 h-12" />
                <h4 className="text-xl font-bold">Страхование</h4>
                <p className="text-blue-100 text-sm">Ваше имущество застраховано на время проведения работ.</p>
              </div>
              <div className="p-8 bg-white rounded-3xl shadow-lg border border-slate-100 space-y-4">
                <Clock className="w-12 h-12 text-blue-600" />
                <h4 className="text-xl font-bold">Оперативность</h4>
                <p className="text-slate-500 text-sm">Приедем в день обращения или в удобное время.</p>
              </div>
              <div className="p-8 bg-white rounded-3xl shadow-lg border border-slate-100 space-y-4">
                <Star className="w-12 h-12 text-blue-600" />
                <h4 className="text-xl font-bold">Качество</h4>
                <p className="text-slate-500 text-sm">Контроль качества на каждом этапе выполнения.</p>
              </div>
              <div className="p-8 bg-indigo-600 rounded-3xl text-white space-y-4">
                <Phone className="w-12 h-12" />
                <h4 className="text-xl font-bold">Поддержка</h4>
                <p className="text-indigo-100 text-sm">Персональный менеджер всегда на связи.</p>
              </div>
            </div>
            <div className="lg:w-1/2 mt-12 lg:mt-0">
              <h2 className="text-4xl font-bold mb-8">Почему выбирают именно «Чистый Дом»?</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">1</div>
                  <div>
                    <h5 className="text-xl font-bold mb-2">Проверенный персонал</h5>
                    <p className="text-slate-600 text-lg">Все сотрудники проходят строгий отбор, обучение и проверку службой безопасности.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">2</div>
                  <div>
                    <h5 className="text-xl font-bold mb-2">Профессиональный инвентарь</h5>
                    <p className="text-slate-600 text-lg">Используем оборудование Karcher и экологичную химию, безопасную для детей и животных.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">3</div>
                  <div>
                    <h5 className="text-xl font-bold mb-2">Фиксированная цена</h5>
                    <p className="text-slate-600 text-lg">Стоимость не меняется в процессе работы. Вы оплачиваете результат после проверки.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Отзывы клиентов</h2>
            <p className="text-slate-400">Нам доверяют тысячи семей в Москве</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="p-8 bg-slate-800 rounded-3xl relative">
                <div className="flex items-center gap-1 text-yellow-400 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-slate-300 italic mb-8 text-lg">"{t.text}"</p>
                <div className="flex items-center gap-4 border-t border-slate-700 pt-6">
                  <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contacts" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-blue-600 -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="lg:flex items-center justify-between bg-white/10 backdrop-blur-xl p-12 rounded-[3rem] border border-white/20 shadow-2xl">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
              <h2 className="text-4xl font-bold mb-6">Готовы сделать ваш дом уютнее?</h2>
              <p className="text-blue-100 text-xl mb-8">Оставьте заявку и получите скидку 10% на первый заказ. Мы перезвоним в течение 5 минут.</p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-medium">+7 (495) 000-00-00</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-medium">Ежедневно: 08:00 — 22:00</span>
                </div>
              </div>
            </div>
            <div className="lg:w-5/12">
              <form className="bg-white p-8 rounded-3xl space-y-4 shadow-xl">
                <h4 className="text-2xl font-bold text-slate-900 mb-4">Оставить заявку</h4>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Ваше имя</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-100 border-none focus:ring-2 focus:ring-blue-600 text-slate-900" placeholder="Александр" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Номер телефона</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl bg-slate-100 border-none focus:ring-2 focus:ring-blue-600 text-slate-900" placeholder="+7 (___) ___-__-__" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Какая услуга нужна?</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-slate-100 border-none focus:ring-2 focus:ring-blue-600 text-slate-900">
                    <option>Генеральная уборка</option>
                    <option>Переезд</option>
                    <option>Мастер на час</option>
                    <option>Другое</option>
                  </select>
                </div>
                <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                  Отправить заявку
                </button>
                <p className="text-xs text-center text-slate-400">Нажимая на кнопку, вы соглашаетесь с политикой конфиденциальности</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <ShieldCheck className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-slate-900">ЧистыйДом</span>
              </div>
              <p className="text-slate-500 max-w-sm">Мы создаем уют и порядок в вашем доме уже более 10 лет. Профессионализм, доверие и безупречный результат в каждом заказе.</p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-slate-200 hover:text-blue-600 cursor-pointer transition">
                  <Instagram className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-slate-200 hover:text-blue-600 cursor-pointer transition">
                  <Facebook className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-slate-200 hover:text-blue-600 cursor-pointer transition">
                  <Twitter className="w-5 h-5" />
                </div>
              </div>
            </div>
            <div>
              <h5 className="font-bold mb-6">Услуги</h5>
              <ul className="space-y-4 text-slate-500">
                <li className="hover:text-blue-600 cursor-pointer transition">Уборка квартир</li>
                <li className="hover:text-blue-600 cursor-pointer transition">Офисный клининг</li>
                <li className="hover:text-blue-600 cursor-pointer transition">Грузоперевозки</li>
                <li className="hover:text-blue-600 cursor-pointer transition">Мастер на час</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6">Компания</h5>
              <ul className="space-y-4 text-slate-500">
                <li className="hover:text-blue-600 cursor-pointer transition">О нас</li>
                <li className="hover:text-blue-600 cursor-pointer transition">Вакансии</li>
                <li className="hover:text-blue-600 cursor-pointer transition">Блог</li>
                <li className="hover:text-blue-600 cursor-pointer transition">Контакты</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200 pt-8 text-center text-slate-400 text-sm">
            © 2024 ООО «Чистый Дом». Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
