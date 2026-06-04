import { User } from 'lucide-react';

const Header = () => {
  const menuItems = [
    { name: 'Главная', active: true },
    { name: 'Каталог', active: false },
    { name: 'Новые продукты', active: false },
    { name: 'О нас', active: false },
    { name: 'Контакты', active: false },
  ];

  return (
    <header className="flex items-center justify-between py-6 px-4 max-w-6xl mx-auto">
      <div className="text-2xl font-bold italic text-green-500">
        Еда в <span className="text-green-600">дом</span>.
      </div>
      
      <nav className="hidden md:block">
        <ul className="flex space-x-8 text-sm font-medium text-gray-600">
          {menuItems.map((item) => (
            <li key={item.name}>
              <a 
                href="#" 
                className={`${item.active ? 'text-gray-900 border-b-2 border-gray-900 pb-1' : 'hover:text-gray-900 transition-colors'}`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-2 border border-gray-200 rounded-full cursor-pointer hover:bg-gray-50 transition-colors">
        <User size={20} className="text-gray-700" />
      </div>
    </header>
  );
};

export default Header;
