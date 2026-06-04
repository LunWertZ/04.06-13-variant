const FooterBanner = () => {
  return (
    <div className="mt-20 relative rounded-3xl overflow-hidden h-[320px] shadow-xl">
      <img 
        src="https://images.unsplash.com/photo-1543353071-873f17a7a088?w=1200&h=600&fit=crop" 
        alt="Fresh vegetables background" 
        className="absolute inset-0 w-full h-full object-cover brightness-[0.3]"
      />
      
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Присоединяйтесь к нам и <br />
          получите <span className="text-green-500">скидку</span> до 50%
        </h2>
        
        <p className="text-gray-300 text-sm md:text-base max-w-2xl mb-10 opacity-80">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's
        </p>

        <div className="bg-white rounded-full p-1.5 pl-8 flex w-full max-w-xl shadow-2xl">
          <input 
            type="email" 
            placeholder="Введите email" 
            className="flex-grow bg-transparent outline-none text-gray-800 text-sm"
          />
          <button className="bg-green-500 hover:bg-green-600 text-white px-10 py-3 rounded-full font-bold text-sm transition-all transform active:scale-95">
            Войти
          </button>
        </div>
      </div>
    </div>
  );
};

export default FooterBanner;
