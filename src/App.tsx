import { useState, useMemo } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import FooterBanner from './components/FooterBanner';
import HowItWorks from './components/HowItWorks';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';
import { products } from './data';
import { ArrowUp, ArrowDown } from 'lucide-react';

function App() {
  const [sortType, setSortType] = useState('none');

  const sortedProducts = useMemo(() => {
    let result = [...products];
    if (sortType === 'price-up') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortType === 'price-down') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortType === 'new') {
      result.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
    }
    return result;
  }, [sortType]);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Header />

      <main className="max-w-6xl mx-auto px-4 pt-8 pb-12">
        {/* Меню */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold tracking-tight">
              Наше <span className="text-green-500 italic">меню</span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-8 mb-10 text-sm font-medium border-b border-gray-100 pb-6">
            <button 
              onClick={() => setSortType('price-up')}
              className={`flex items-center gap-1.5 transition-colors ${sortType === 'price-up' ? 'text-green-600 underline underline-offset-8' : 'text-gray-400 hover:text-gray-700'}`}
            >
              По цене <ArrowUp size={14} />
            </button>
            <button 
              onClick={() => setSortType('price-down')}
              className={`flex items-center gap-1.5 transition-colors ${sortType === 'price-down' ? 'text-green-600 underline underline-offset-8' : 'text-gray-400 hover:text-gray-700'}`}
            >
              По цене <ArrowDown size={14} />
            </button>
            <button 
              onClick={() => setSortType('new')}
              className={`transition-colors ${sortType === 'new' ? 'text-green-600 underline underline-offset-8' : 'text-gray-400 hover:text-gray-700'}`}
            >
              Сначала новинки
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <HowItWorks />
        <AboutUs />
        <FooterBanner />
      </main>

      <Footer />
    </div>
  );
}

export default App;
