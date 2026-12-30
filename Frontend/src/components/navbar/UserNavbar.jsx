import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiMapPin, FiShoppingBag, FiMenu, FiX, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useAddresses } from '../../hooks/useAddresses.js';
import { useDeliveryAddress } from '../../context/DeliveryAddressContext.jsx';

const links = [
  { to: '/user/dashboard', label: 'Home' },
  { to: '/user/restaurants', label: 'Restaurants' },
  { to: '/user/food', label: 'Food' },
  { to: '/user/orders', label: 'Orders' },
];

export default function UserNavbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const { addresses, loading: addressesLoading, loadError: addressesError } = useAddresses();
  const { selectedAddressId, selectedAddressLabel, selectDeliveryAddress } = useDeliveryAddress();
  const navigate = useNavigate();
  const selectedAddressName = addresses.find((address) => address.id === selectedAddressId)?.label
    || selectedAddressLabel
    || (!selectedAddressId ? addresses[0]?.label : null);

  useEffect(() => {
    if (addressesLoading || addressesError) return;
    if (selectedAddressId || addresses.length === 0) return;
    selectDeliveryAddress(addresses[0].id, addresses[0].label);
  }, [addresses, addressesError, addressesLoading, selectedAddressId]);

  return (
    <header className="sticky top-0 z-40 border-b border-char/5 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <Link to="/user/dashboard" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-blob bg-chili font-display text-lg font-bold text-white">
            F
          </span>
          <span className="font-display text-xl font-bold tracking-tight">Forkline</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-char text-cream' : 'text-char/70 hover:bg-char/5'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/user/address"
            title={selectedAddressName || 'No saved delivery address'}
            aria-label={selectedAddressName || 'No saved delivery address'}
            className="flex items-center gap-1.5 rounded-full border border-char/10 px-3 py-2 text-xs font-medium text-char/70 hover:border-char/20"
          >
            <FiMapPin size={14} className="text-chili" />
            {selectedAddressName && <span>{selectedAddressName}</span>}
          </Link>
          <Link to="/user/cart" className="relative rounded-full border border-char/10 p-2.5 text-char/70 hover:border-char/20">
            <FiShoppingBag size={16} />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-chili text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>
          <Link to="/user/profile" className="flex items-center gap-2 rounded-full bg-char/5 py-1 pl-1 pr-3 hover:bg-char/10">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mango text-xs font-bold text-char">
              {user?.name?.[0] || 'U'}
            </span>
            <span className="text-sm font-medium">{user?.name?.split(' ')[0] || 'Profile'}</span>
          </Link>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="rounded-full p-2.5 text-char/50 hover:bg-char/5 hover:text-chili"
            title="Logout"
          >
            <FiLogOut size={16} />
          </button>
        </div>

        <button className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-char/5 bg-cream px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            <Link
              to="/user/address"
              onClick={() => setOpen(false)}
              title={selectedAddressName || 'No saved delivery address'}
              aria-label={selectedAddressName || 'No saved delivery address'}
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-char/70"
            >
              <FiMapPin size={16} className="text-chili" />
              {selectedAddressName && <span>{selectedAddressName}</span>}
            </Link>
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-char text-cream' : 'text-char/70'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/user/cart" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-medium text-char/70">
              Cart ({itemCount})
            </Link>
            <Link to="/user/profile" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-medium text-char/70">
              Profile
            </Link>
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="rounded-xl px-3 py-2.5 text-left text-sm font-medium text-chili"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
