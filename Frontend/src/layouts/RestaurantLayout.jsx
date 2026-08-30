import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { FiMenu } from 'react-icons/fi';
import {
  MdOutlineDashboard,
  MdOutlineReceiptLong,
  MdOutlineRestaurantMenu,
  MdOutlineCategory,
  MdOutlineStorefront,
  MdOutlineInsights,
  MdOutlineSettings,
} from 'react-icons/md';
import DashboardSidebar from '../components/sidebar/DashboardSidebar.jsx';

const items = [
  { to: '/restaurant/dashboard', label: 'Dashboard', icon: MdOutlineDashboard, end: true },
  { to: '/restaurant/orders', label: 'Orders', icon: MdOutlineReceiptLong },
  { to: '/restaurant/menu', label: 'Menu', icon: MdOutlineRestaurantMenu },
  { to: '/restaurant/categories', label: 'Categories', icon: MdOutlineCategory },
  { to: '/restaurant/profile', label: 'Restaurant Profile', icon: MdOutlineStorefront },
  { to: '/restaurant/analytics', label: 'Analytics', icon: MdOutlineInsights },
  { to: '/restaurant/settings', label: 'Settings', icon: MdOutlineSettings },
];

export default function RestaurantLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="flex min-h-screen bg-cream">
      <DashboardSidebar items={items} brandLabel="Restaurant Partner" mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-char/5 bg-white px-4 py-3 lg:hidden">
          <button onClick={() => setMobileOpen(true)}>
            <FiMenu size={20} />
          </button>
          <span className="font-display font-bold">Restaurant Partner</span>
        </header>
        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
