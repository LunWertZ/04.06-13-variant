import { ShoppingBasket, CreditCard, Truck, Utensils } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <ShoppingBasket className="text-green-500" size={32} />,
      title: "Выбираете товары",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's."
    },
    {
      icon: <CreditCard className="text-green-500" size={32} />,
      title: "Оформляете заказ",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's"
    },
    {
      icon: <Truck className="text-green-500" size={32} />,
      title: "Быстрая доставка",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's."
    },
    {
      icon: <Utensils className="text-green-500" size={32} />,
      title: "Наслаждаетесь",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's."
    }
  ];

  return (
    <section className="py-20 border-t border-gray-100">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Как это <span className="text-green-500 italic">работает</span></h2>
        <p className="text-gray-500 max-w-xl mx-auto text-sm">Мы максимально упростили процесс заказа, чтобы вы могли тратить время на то, что действительно важно.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-100 transition-colors transform group-hover:-translate-y-1 transition-transform">
              {step.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">{step.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
