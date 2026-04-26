import { useState, useEffect } from 'react';
import { X, Upload, Image as ImageIcon } from 'lucide-react';
import { useProducts, Product } from '../contexts/ProductContext';

interface ProductFormProps {
  product: Product | null;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export default function ProductForm({ product, onClose, onSuccess }: ProductFormProps) {
  const { addProduct, updateProduct } = useProducts();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    weight: '500g',
    flavor: 'strawberry' as Product['flavor'],
    description: '',
    in_stock: true,
    image: '',
  });
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price.toString(),
        weight: product.weight,
        flavor: product.flavor,
        description: product.description || '',
        in_stock: product.in_stock,
        image: product.image || '',
      });
      setImagePreview(product.image || '');
    }
  }, [product]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Dosya boyutu 5MB\'dan küçük olmalıdır.');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData({ ...formData, image: base64String });
        setImagePreview(base64String);
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      if (!formData.name.trim()) {
        throw new Error('Ürün adı zorunludur');
      }

      if (!formData.price || parseFloat(formData.price) <= 0) {
        throw new Error('Geçerli bir fiyat giriniz');
      }

      const flavorColors: Record<Product['flavor'], string> = {
        strawberry: '#DC2626',
        apricot: '#EA580C',
        cherry: '#BE123C',
        fig: '#7C2D12',
        blackberry: '#581C87',
        quince: '#CA8A04',
      };

      const productData = {
        name: formData.name.trim(),
        price: parseFloat(formData.price),
        weight: formData.weight.trim(),
        flavor: formData.flavor,
        color: flavorColors[formData.flavor],
        description: formData.description.trim() || undefined,
        in_stock: formData.in_stock,
        image: formData.image || undefined,
      };

      if (product) {
        await updateProduct(product.id, productData);
        onSuccess('Ürün başarıyla güncellendi!');
      } else {
        await addProduct(productData);
        onSuccess('Ürün başarıyla eklendi!');
      }
    } catch (error) {
      console.error('Ürün kaydedilirken hata oluştu:', error);
      const errorMessage = error instanceof Error ? error.message : 'İşlem sırasında bir hata oluştu. Lütfen tekrar deneyin.';
      setError(errorMessage);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            {product ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ürün Görseli
            </label>
            <div className="flex items-center gap-4">
              <div className="w-32 h-32 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg flex items-center justify-center overflow-hidden border-2 border-gray-200">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon className="text-gray-400" size={48} />
                )}
              </div>
              <div className="flex-1">
                <label className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg cursor-pointer transition-colors inline-flex">
                  <Upload size={20} />
                  Görsel Yükle
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
                <p className="text-sm text-gray-500 mt-2">
                  PNG, JPG veya WEBP (Maks. 5MB)
                </p>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Ürün Adı
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
              placeholder="Örn: Çilek Reçeli"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                Fiyat (₺)
              </label>
              <input
                type="number"
                id="price"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                placeholder="Örn: 85"
                min="0"
                step="0.01"
                required
              />
            </div>

            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
                Gramaj
              </label>
              <input
                type="text"
                id="weight"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                placeholder="Örn: 500g"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="flavor" className="block text-sm font-medium text-gray-700 mb-2">
              Reçel Türü
            </label>
            <select
              id="flavor"
              value={formData.flavor}
              onChange={(e) => setFormData({ ...formData, flavor: e.target.value as Product['flavor'] })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            >
              <option value="strawberry">Çilek</option>
              <option value="apricot">Kayısı</option>
              <option value="cherry">Vişne</option>
              <option value="fig">İncir</option>
              <option value="blackberry">Böğürtlen</option>
              <option value="quince">Ayva</option>
            </select>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Açıklama
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-vertical"
              placeholder="Örn: Tamamen doğal malzemelerden hazırlanmış, katkısız ve sağlıklı reçel..."
              rows={4}
            />
            <p className="text-sm text-gray-500 mt-1">Bu açıklama ürün kartlarında görünecektir.</p>
          </div>

          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.in_stock}
                onChange={(e) => setFormData({ ...formData, in_stock: e.target.checked })}
                className="w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
              />
              <span className="text-sm font-medium text-gray-700">Stokta Var</span>
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Kaydediliyor...' : product ? 'Güncelle' : 'Ekle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
