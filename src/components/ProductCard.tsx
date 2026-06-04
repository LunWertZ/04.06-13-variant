import { Heart } from 'lucide-react';

export interface Product {
  id: number;
  title: string;
  price: number;
  unit: string;
  description: string;
  image: string;
  isNew: boolean;
  discount: string | null;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm relative flex flex-col h-full hover:shadow-md transition-shadow">
      <button className="absolute top-5 right-5 text-gray-400 hover:text-red-500 transition-colors">
        <Heart size={20} />
      </button>

      {product.discount && (
        <span className="absolute top-5 left-5 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">
          {product.discount}
        </span>
      )}

      {product.isNew && (
        <span className="absolute top-5 left-5 bg-orange-400 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
          Новинка
        </span>
      )}

      <div className="h-44 flex items-center justify-center mb-6 mt-4">
        <img 
          src={product.image} 
          alt={product.title} 
          className="max-h-full object-contain"
        />
      </div>

      <div className="flex justify-between items-baseline mb-3">
        <h3 className="text-xl font-bold text-gray-800">{product.title}</h3>
        <p className="text-xl font-bold text-gray-900 whitespace-nowrap ml-2">
          {product.price}Р/{product.unit}
        </p>
      </div>

      <p className="text-gray-500 text-[13px] leading-snug mb-6 flex-grow">
        {product.description}
      </p>

      <button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg text-sm transition-colors uppercase tracking-wider">
        Купить
      </button>
    </div>
  );
};

export default ProductCard;
