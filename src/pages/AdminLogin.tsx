import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, ArrowLeft } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Toast from '../components/Toast';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [showError, setShowError] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (login(password)) {
      navigate('/admin/dashboard');
    } else {
      setShowError(true);
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-amber-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <Link
          to="/"
          className="mb-6 flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Geri Dön</span>
        </Link>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-emerald-100 p-4 rounded-full">
              <Lock className="text-emerald-600" size={32} />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">
            Admin Girişi
          </h1>
          <p className="text-gray-600 text-center mb-8">
            Yönetim paneline erişim için giriş yapın
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Şifre
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                placeholder="Şifrenizi girin"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors shadow-md hover:shadow-lg"
            >
              Giriş Yap
            </button>
          </form>
        </div>
      </div>

      <Toast
        message="Şifre hatalı. Lütfen tekrar deneyin."
        isVisible={showError}
        onClose={() => setShowError(false)}
        type="error"
      />
    </div>
  );
}
