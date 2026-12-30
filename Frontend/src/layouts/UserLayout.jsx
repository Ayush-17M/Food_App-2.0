import { Outlet } from 'react-router-dom';
import UserNavbar from '../components/navbar/UserNavbar.jsx';
import MobileBottomNav from '../components/navbar/MobileBottomNav.jsx';
import { DeliveryAddressProvider } from '../context/DeliveryAddressContext.jsx';

export default function UserLayout() {
  return (
    <DeliveryAddressProvider>
      <div className="min-h-screen bg-cream">
        <UserNavbar />
        <main className="mx-auto max-w-7xl px-4 pb-24 pt-6 sm:pb-16 lg:px-8">
          <Outlet />
        </main>
        <MobileBottomNav />
      </div>
    </DeliveryAddressProvider>
  );
}
