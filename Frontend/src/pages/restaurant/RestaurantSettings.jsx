import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext.jsx';
import { useRestaurants } from '../../hooks/useRestaurants.js';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';

export default function RestaurantSettings() {
  const { user, logout } = useAuth();
  const { getById, updateRestaurant } = useRestaurants();
  const restaurantId = user?.restaurantId || user?.id;
  const restaurant = getById(restaurantId);

  const [notifications, setNotifications] = useState({ newOrder: true, orderCancelled: true, promotions: false, weeklyReport: true });
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [showDeactivate, setShowDeactivate] = useState(false);

  const toggle = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
    toast.success('Preference updated');
  };

  const changePassword = (e) => {
    e.preventDefault();
    if (pwForm.next.length < 8) return toast.error('New password must be at least 8 characters');
    if (pwForm.next !== pwForm.confirm) return toast.error('Passwords do not match');
    setPwForm({ current: '', next: '', confirm: '' });
    toast.success('Password changed');
  };

  const deactivate = () => {
    updateRestaurant(restaurantId, { open: false });
    setShowDeactivate(false);
    toast.success('Restaurant deactivated');
  };

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold">Settings</h1>

      <div className="card max-w-xl p-6">
        <p className="mb-4 text-sm font-bold">Restaurant information</p>
        <div className="space-y-1 text-sm text-char/60">
          <p><span className="font-semibold text-char">Name:</span> {restaurant?.name}</p>
          <p><span className="font-semibold text-char">Owner:</span> {user?.name}</p>
          <p><span className="font-semibold text-char">Email:</span> {user?.email}</p>
          <p><span className="font-semibold text-char">Status:</span> {restaurant?.open ? 'Open' : 'Closed'}</p>
        </div>
      </div>

      <div className="card mt-6 max-w-xl p-6">
        <p className="mb-4 text-sm font-bold">Notification preferences</p>
        <div className="space-y-4">
          {[
            { key: 'newOrder', label: 'New order alerts' },
            { key: 'orderCancelled', label: 'Order cancellation alerts' },
            { key: 'promotions', label: 'Marketing & promotions' },
            { key: 'weeklyReport', label: 'Weekly performance report' },
          ].map((n) => (
            <label key={n.key} className="flex items-center justify-between">
              <span className="text-sm">{n.label}</span>
              <button onClick={() => toggle(n.key)} className={`h-6 w-11 rounded-full transition ${notifications[n.key] ? 'bg-chili' : 'bg-char/15'}`}>
                <span className={`block h-5 w-5 translate-y-0.5 rounded-full bg-white transition ${notifications[n.key] ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </button>
            </label>
          ))}
        </div>
      </div>

      <form onSubmit={changePassword} className="card mt-6 max-w-xl space-y-4 p-6">
        <p className="text-sm font-bold">Change password</p>
        <div>
          <label className="label">Current password</label>
          <input type="password" className="input" value={pwForm.current} onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })} />
        </div>
        <div>
          <label className="label">New password</label>
          <input type="password" className="input" value={pwForm.next} onChange={(e) => setPwForm({ ...pwForm, next: e.target.value })} />
        </div>
        <div>
          <label className="label">Confirm new password</label>
          <input type="password" className="input" value={pwForm.confirm} onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })} />
        </div>
        <button type="submit" className="btn-primary">
          Update Password
        </button>
      </form>

      <div className="card mt-6 max-w-xl p-6">
        <p className="mb-1 text-sm font-bold text-chili">Deactivate restaurant</p>
        <p className="mb-3 text-xs text-char/50">Temporarily hide your restaurant from customer search results.</p>
        <button onClick={() => setShowDeactivate(true)} className="btn-secondary !border-chili !text-chili hover:!bg-chili hover:!text-white">
          Deactivate
        </button>
      </div>

      <ConfirmDialog open={showDeactivate} title="Deactivate your restaurant?" message="Customers won't be able to find or order from you until you reactivate." confirmLabel="Deactivate" danger onConfirm={deactivate} onCancel={() => setShowDeactivate(false)} />
    </div>
  );
}
