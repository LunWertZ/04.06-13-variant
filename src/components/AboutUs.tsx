const AboutUs = () => {
  return (
    <section className="py-20 border-t border-gray-100">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop" 
            alt="Наш магазин" 
            className="rounded-3xl shadow-2xl object-cover"
          />
        </div>
        
        <div className="lg:w-1/2">
          <h2 className="text-4xl font-bold mb-8 leading-tight">
            О нас: Мы верим в <br />
            <span className="text-green-500 italic">качество и свежесть</span>
          </h2>
          
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <p>
              «Еда в дом» — это не просто сервис доставки. Это команда единомышленников, которые любят вкусную и полезную еду. Мы работаем напрямую с проверенными фермерами и поставщиками, чтобы в ваш дом попадали только самые лучшие продукты.
            </p>
            <p>
              Каждое утро наши специалисты лично отбирают овощи, фрукты и другие продукты, проверяя их на соответствие высочайшим стандартам качества. Мы ценим ваше время и здоровье, поэтому гарантируем скорость и надежность каждого заказа.
            </p>
            <div className="pt-4 flex gap-12">
              <div>
                <div className="text-3xl font-bold text-green-600 mb-1">5000+</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest font-bold">Клиентов</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-1">150+</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest font-bold">Товаров</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-1">1час</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest font-bold">Доставка</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
