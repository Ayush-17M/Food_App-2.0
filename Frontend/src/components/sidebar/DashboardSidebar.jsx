import { NavLink, useNavigate } from 'react-router-dom';
import { FiLogOut, FiX } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';

export default function DashboardSidebar({ items, brandLabel, mobileOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-40 bg-char/40 lg:hidden" onClick={onClose} />}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-char text-cream transition-transform lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-blob bg-chili font-display text-sm font-bold">
              F
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-bold">Forkline</p>
              <p className="text-[11px] uppercase tracking-wide text-cream/50">{brandLabel}</p>
            </div>
          </div>
          <button className="lg:hidden" onClick={onClose}>
            <FiX size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? 'bg-chili text-white' : 'text-cream/70 hover:bg-white/5 hover:text-cream'
                }`
              }
            >
              <item.icon size={17} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-3">
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mango text-sm font-bold text-char">
              {user?.name?.[0] || 'U'}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{user?.name || 'User'}</p>
              <p className="truncate text-xs text-cream/50">{user?.email}</p>
            </div>
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="rounded-lg p-2 text-cream/50 hover:bg-white/5 hover:text-chili"
              title="Logout"
            >
              <FiLogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
