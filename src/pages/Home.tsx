import { useState } from 'react';
import { ShoppingCart, Leaf, Heart, Mail, Phone, MapPin, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ShoppingCartDrawer, { CartItem } from '../components/ShoppingCart';
import Toast from '../components/Toast';
import { useProducts, Product } from '../contexts/ProductContext';
import { generateWhatsAppCheckoutLink } from '../utils/whatsapp';

export default function Home() {
  const { products } = useProducts();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [shouldShakeCart, setShouldShakeCart] = useState(false);

  const availableProducts = products.filter(p => p.in_stock);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setShowToast(true);
    setShouldShakeCart(true);
    setTimeout(() => setShouldShakeCart(false), 500);
  };

  const handleUpdateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
    } else {
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const handleCheckout = () => {
    const whatsappLink = generateWhatsAppCheckoutLink(cartItems);
    window.open(whatsappLink, '_blank');
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-amber-50">
      <header className="bg-white shadow-md sticky top-0 z-30">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/gulen_logo.png"
                alt="Gülen Doğa"
                className="w-14 h-14 rounded-full object-cover shadow-md"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Gülen Doğa</h1>
                <p className="text-xs text-gray-600">Doğanın Gülümsemesi Kavanozda</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => scrollToSection('home')}
                className="text-gray-700 hover:text-emerald-600 font-medium transition-colors"
              >
                Ana Sayfa
              </button>
              <button
                onClick={() => scrollToSection('products')}
                className="text-gray-700 hover:text-emerald-600 font-medium transition-colors"
              >
                Ürünlerimiz
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-gray-700 hover:text-emerald-600 font-medium transition-colors"
              >
                Hakkımızda
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-gray-700 hover:text-emerald-600 font-medium transition-colors"
              >
                İletişim
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/admin')}
                className="relative p-2 bg-gray-700 hover:bg-gray-800 text-white rounded-full transition-colors group"
                title="Yönetici Girişi"
              >
                <Lock size={22} />
                <span className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  Yönetici Girişi
                </span>
              </button>

              <motion.button
                onClick={() => setIsCartOpen(true)}
                animate={shouldShakeCart ? { rotate: [0, -10, 10, -10, 0] } : { rotate: 0 }}
                transition={{ duration: 0.5 }}
                className="relative p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full transition-colors"
              >
                <ShoppingCart size={24} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </motion.button>
            </div>
          </div>
        </nav>
      </header>

      <section id="home" className="relative bg-gradient-to-br from-emerald-50 to-amber-50 py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
              Doğanın Gülümsemesi<br />
              <span className="text-emerald-600">Kavanozda</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              El emeği, göz nuru, tamamen doğal ve katkısız organik reçellerimizle
              kahvaltı sofralarınıza lezzet katın. Her kavanoz, doğanın en taze
              meyvelerinden özenle hazırlanır.
            </p>
            <button
              onClick={() => scrollToSection('products')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Şimdi Sipariş Ver
            </button>
          </div>
          <div className="relative">
            <img
              src="/foto1.jfif"
              alt="Organik Reçeller"
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
              <div className="flex items-center gap-3">
                <Heart className="text-red-500" size={40} />
                <div>
                  <p className="font-bold text-2xl text-gray-800">%100</p>
                  <p className="text-sm text-gray-600">Doğal & Organik</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Ürünlerimiz
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tamamen doğal, katkısız ve özenle hazırlanmış organik reçellerimizi keşfedin
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {availableProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          {availableProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Şu anda stokta ürün bulunmamaktadır.</p>
            </div>
          )}
        </div>
      </section>

      <section id="about" className="bg-white py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <img
              src="/gulen_logo.png"
              alt="Hakkımızda"
              className="w-96 h-96 rounded-full shadow-2xl object-cover"
            />
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Hakkımızda
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Gülen Doğa olarak, doğanın bereketini sofranıza taşımanın gururunu
              yaşıyoruz. Organik tarım yöntemleriyle yetiştirilen meyvelerden,
              geleneksel tariflerle hazırladığımız reçellerimiz tamamen el yapımı
              ve katkısızdır.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Her kavanozda özen, sevgi ve doğallık var. Ailenizin sağlığı için
              en iyisini sunmak, bizim için bir öncelik.
            </p>
            <div className="flex items-center gap-4 mb-4">
              <Leaf className="text-emerald-600" size={32} />
              <span className="text-gray-700 font-semibold">%100 Organik</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <Heart className="text-red-500" size={32} />
              <span className="text-gray-700 font-semibold">El Yapımı</span>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-emerald-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              İletişim
            </h2>
            <p className="text-lg text-gray-600">
              Sorularınız için bizimle iletişime geçin
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <Phone className="mx-auto mb-4 text-emerald-600" size={48} />
              <h3 className="font-bold text-gray-800 mb-2">Telefon</h3>
              <p className="text-gray-600">+90 546 576 86 39</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <Mail className="mx-auto mb-4 text-emerald-600" size={48} />
              <h3 className="font-bold text-gray-800 mb-2">E-posta</h3>
              <p className="text-gray-600">info@gulendoga.com</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <MapPin className="mx-auto mb-4 text-emerald-600" size={48} />
              <h3 className="font-bold text-gray-800 mb-2">Adres</h3>
              <p className="text-gray-600">İstanbul, Türkiye</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Leaf size={24} />
            <span className="text-xl font-bold">Gülen Doğa</span>
          </div>
          <p className="text-gray-400 mb-4">Doğanın Gülümsemesi Kavanozda</p>
          <p className="text-gray-500 text-sm">
            © 2024 Gülen Doğa. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>

      <ShoppingCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />

      <Toast
        message="Ürün sepete eklendi"
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
}
