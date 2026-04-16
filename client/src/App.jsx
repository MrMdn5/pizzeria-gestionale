import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import LoginPage from './pages/LoginPage';
import SalaPage from './pages/SalaPage';
import AsportoPage from './pages/AsportoPage';
import CassaPage from './pages/CassaPage';
import Layout from './components/Layout';

const ProtectedRoute = ({ children }) => {
  const token = useAuthStore(s => s.token);
  return token ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/sala" replace />} />
          <Route path="sala" element={<SalaPage />} />
          <Route path="asporto" element={<AsportoPage />} />
          <Route path="cassa" element={<CassaPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
