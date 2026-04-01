import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, LogOut, Plus, Trash2, CreditCard as Edit2, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useProducts, Product } from '../contexts/ProductContext';
import Toast from '../components/Toast';
import ProductForm from '../components/ProductForm';

export default function AdminDashboard() {
  const { logout } = useAuth();
  const { products, deleteProduct, toggleStock } = useProducts();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Bu ürünü silmek istediğinizden emin misiniz?')) {
      try {
        await deleteProduct(id);
        setToastMessage('Ürün başarıyla silindi!');
        setToastType('success');
        setShowToast(true);
      } catch (error) {
        console.error('Ürün silinirken hata oluştu:', error);
        setToastMessage('Ürün silinirken hata oluştu!');
        setToastType('error');
        setShowToast(true);
      }
    }
  };

  const handleToggleStock = async (id: number, currentStock: boolean) => {
    try {
      await toggleStock(id, !currentStock);
      setToastMessage('Stok durumu güncellendi!');
      setToastType('success');
      setShowToast(true);
    } catch (error) {
      console.error('Stok durumu güncellenirken hata oluştu:', error);
      setToastMessage('Stok durumu güncellenirken hata oluştu!');
      setToastType('error');
      setShowToast(true);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleFormSuccess = (message: string) => {
    setToastMessage(message);
    setToastType('success');
    setShowToast(true);
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-amber-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors"
              >
                <ArrowLeft size={20} />
                <span className="hidden sm:inline">Geri Dön</span>
              </Link>
              <h1 className="text-2xl font-bold text-gray-800">Yönetim Paneli</h1>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              <LogOut size={20} />
              <span className="hidden sm:inline">Çıkış Yap</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Ürün Yönetimi</h2>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors shadow-md"
            >
              <Plus size={20} />
              Yeni Ürün Ekle
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Görsel</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Ürün Adı</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Fiyat</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Gramaj</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Stok Durumu</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg flex items-center justify-center overflow-hidden">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="text-gray-400" size={24} />
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-800">{product.name}</td>
                    <td className="py-3 px-4 text-emerald-700 font-semibold">{product.price}₺</td>
                    <td className="py-3 px-4 text-gray-600">{product.weight}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggleStock(product.id, product.in_stock)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                          product.in_stock
                            ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                            : 'bg-red-100 text-red-700 hover:bg-red-200'
                        }`}
                      >
                        {product.in_stock ? 'Stokta Var' : 'Stokta Yok'}
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEdit(product)}
                          className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
                          title="Düzenle"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                          title="Sil"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {products.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Henüz ürün bulunmamaktadır.</p>
                <p className="text-gray-400 text-sm mt-2">Yeni ürün eklemek için yukarıdaki butona tıklayın.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {showForm && (
        <ProductForm
          product={editingProduct}
          onClose={handleFormClose}
          onSuccess={handleFormSuccess}
        />
      )}

      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        type={toastType}
      />
    </div>
  );
}
