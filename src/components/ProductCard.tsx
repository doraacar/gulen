import { ShoppingCart } from 'lucide-react';
import { Product } from '../contexts/ProductContext';
import JamIllustration from './JamIllustrations';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col h-full">
      <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center p-8">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <JamIllustration
            flavor={product.flavor}
            className="w-full h-full transform group-hover:scale-110 transition-transform duration-500"
          />
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500 font-medium">{product.weight}</span>
          <span className="text-2xl font-bold text-emerald-700">{product.price}₺</span>
        </div>

        {product.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {product.description}
          </p>
        )}

        <button
          onClick={() => onAddToCart(product)}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors duration-200 mt-auto"
        >
          <ShoppingCart size={20} />
          Sepete Ekle
        </button>
      </div>
    </div>
  );
}
