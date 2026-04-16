import { Outlet, NavLink } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useNotificationStore } from '../store/notificationStore';
import { UtensilsCrossed, ShoppingBag, CreditCard, Bell, LogOut } from 'lucide-react';
import { useEffect } from 'react';
import { socket } from '../socket/socket';
import { useTableStore } from '../store/tableStore';

export default function Layout() {
  const user = useAuthStore(s => s.user);
  const logout = useAuthStore(s => s.logout);
  const addNotification = useNotificationStore(s => s.addNotification);
  const notifications = useNotificationStore(s => s.notifications);
  const updateTable = useTableStore(s => s.updateTable);
  const unread = notifications.filter(n => !n.read).length;

  useEffect(() => {
    socket.on('notification:new', addNotification);
    socket.on('table:changed', updateTable);
    return () => {
      socket.off('notification:new', addNotification);
      socket.off('table:changed', updateTable);
    };
  }, []);

  const navClass = ({ isActive }) =>
    `flex flex-col items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
      isActive ? 'bg-orange-500 text-white' : 'text-gray-600 hover:bg-gray-100'
    }`;

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🍕</span>
          <div>
            <h1 className="font-bold text-gray-900 text-base leading-tight">Pizzeria</h1>
            <p className="text-xs text-gray-500">{user?.name} · {user?.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2 rounded-xl hover:bg-gray-100">
            <Bell size={20} className="text-gray-600" />
            {unread > 0 && (
              <span className="absolute top-1 right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>
          <button onClick={logout} className="p-2 rounded-xl hover:bg-gray-100">
            <LogOut size={20} className="text-gray-600" />
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-hidden">
        <Outlet />
      </main>

      {/* Bottom Nav */}
      <nav className="bg-white border-t border-gray-100 px-4 py-2 flex gap-2 justify-center flex-shrink-0">
        <NavLink to="/sala" className={navClass}>
          <UtensilsCrossed size={20} />
          <span>Sala</span>
        </NavLink>
        <NavLink to="/asporto" className={navClass}>
          <ShoppingBag size={20} />
          <span>Asporto</span>
        </NavLink>
        {user?.role === 'CASSA' && (
          <NavLink to="/cassa" className={navClass}>
            <CreditCard size={20} />
            <span>Cassa</span>
          </NavLink>
        )}
      </nav>
    </div>
  );
}
