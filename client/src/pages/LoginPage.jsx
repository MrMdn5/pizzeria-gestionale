import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { connectSocket } from '../socket/socket';
import api from '../api/api';

export default function LoginPage() {
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore(s => s.login);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!name || pin.length < 4) { setError('Inserisci nome e PIN'); return; }
    setLoading(true);
    setError('');
    try {
      const { token, user } = await api.post('/auth/login', { name, pin });
      login(token, user);
      connectSocket(token);
      navigate('/sala');
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4">
      <div className="card p-8 w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🍕</div>
          <h1 className="text-2xl font-bold text-gray-900">Gestionale</h1>
          <p className="text-gray-500 text-sm mt-1">Pizzeria</p>
        </div>
        <div className="space-y-4">
          <input
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-orange-400"
            placeholder="Nome operatore"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <input
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-orange-400"
            type="password"
            placeholder="PIN (4+ cifre)"
            maxLength={8}
            inputMode="numeric"
            value={pin}
            onChange={e => setPin(e.target.value.replace(/\D/g, ''))}
          />
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            className="btn-primary w-full text-lg"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? 'Accesso...' : 'Accedi'}
          </button>
        </div>
      </div>
    </div>
  );
}
