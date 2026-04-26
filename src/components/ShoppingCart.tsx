import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Product } from '../contexts/ProductContext';
import JamIllustration from './JamIllustrations';

export interface CartItem extends Product {
  quantity: number;
}

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
  onCheckout: () => void;
}

export default function ShoppingCart({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onCheckout
}: ShoppingCartProps) {
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full md:w-96 bg-amber-50 shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-amber-200 bg-white">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <ShoppingBag className="text-emerald-600" />
              Sepetim
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag size={64} className="text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">Sepetiniz boş</p>
                <p className="text-gray-400 text-sm mt-2">Ürün eklemek için alışverişe başlayın</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-4 shadow-sm flex gap-4"
                  >
                    <div className="w-20 h-20 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg flex items-center justify-center p-2">
                      <JamIllustration flavor={item.flavor} className="w-full h-full" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.weight}</p>
                      <p className="text-emerald-700 font-bold mt-1">{item.price}₺</p>
                    </div>
                    <div className="flex flex-col items-center justify-between">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 bg-emerald-100 hover:bg-emerald-200 rounded-lg transition-colors"
                      >
                        <Plus size={16} className="text-emerald-700" />
                      </button>
                      <span className="font-semibold text-gray-800 my-2">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-1 bg-red-100 hover:bg-red-200 rounded-lg transition-colors"
                      >
                        <Minus size={16} className="text-red-700" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="border-t border-amber-200 p-6 bg-white">
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-semibold text-gray-700">Toplam Tutar:</span>
                <span className="text-3xl font-bold text-emerald-700">{totalPrice}₺</span>
              </div>
              <button
                onClick={onCheckout}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition-colors shadow-lg hover:shadow-xl"
              >
                Siparişi Tamamla
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
