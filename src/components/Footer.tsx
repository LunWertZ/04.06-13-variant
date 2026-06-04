import { Globe, Send, Share2, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="text-2xl font-bold italic text-green-500">
              Еда в <span className="text-green-600">дом</span>.
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Ваш надежный партнер в мире свежих и качественных продуктов прямо из фермерских хозяйств.
            </p>
            <div className="flex gap-4">
              <a href="#" title="Наш сайт" className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-green-500 hover:border-green-500 transition-all">
                <Globe size={18} />
              </a>
              <a href="#" title="Telegram" className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-green-500 hover:border-green-500 transition-all">
                <Send size={18} />
              </a>
              <a href="#" title="Поделиться" className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-green-500 hover:border-green-500 transition-all">
                <Share2 size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Каталог</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-green-600 transition-colors">Овощи и зелень</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Фрукты и ягоды</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Мясо и птица</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Молочные продукты</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Бакалея</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Компания</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-green-600 transition-colors">О нас</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Доставка и оплата</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Вакансии</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Партнерам</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Политика конфиденциальности</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Контакты</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-green-500" />
                <span>+7 (999) 123-45-67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-green-500" />
                <span>info@edavdom.ru</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-green-500" />
                <span>г. Москва, ул. Свежая, 15</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-200 flex flex-col md:row justify-between items-center text-gray-400 text-xs">
          <p>© 2026 Еда в дом. Все права защищены.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-600">Условия пользования</a>
            <a href="#" className="hover:text-gray-600">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
