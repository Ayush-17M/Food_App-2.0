import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext.jsx';
import { useRestaurants } from '../../hooks/useRestaurants.js';
import ImageUpload from '../../components/common/ImageUpload.jsx';

export default function RestaurantProfile() {
  const { user } = useAuth();
  const { getById, updateRestaurant } = useRestaurants();
  const restaurantId = user?.restaurantId || user?.id;
  const restaurant = getById(restaurantId);

  const [form, setForm] = useState({
    name: restaurant?.name || '',
    cuisine: restaurant?.cuisine || '',
    phone: user?.phone || '',
    email: user?.email || '',
    location: restaurant?.location || '',
    openTime: '11:00',
    closeTime: '23:00',
    radius: '6',
    description: 'Slow-cooked classics made the way grandma intended.',
    image: restaurant?.image || '',
  });

  const save = (e) => {
    e.preventDefault();
    updateRestaurant(restaurantId, { name: form.name, cuisine: form.cuisine, location: form.location, image: form.image });
    toast.success('Restaurant profile updated');
  };

  const toggleOpen = () => {
    updateRestaurant(restaurantId, { open: !restaurant.open });
    toast.success(restaurant.open ? 'Restaurant marked as Closed' : 'Restaurant marked as Open');
  };

  if (!restaurant) return null;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold">Restaurant Profile</h1>
        <button onClick={toggleOpen} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${restaurant.open ? 'bg-basil-50 text-basil' : 'bg-chili-50 text-chili'}`}>
          <span className={`h-2 w-2 rounded-full ${restaurant.open ? 'bg-basil' : 'bg-chili'}`} />
          {restaurant.open ? 'Currently Open' : 'Currently Closed'}
        </button>
      </div>

      <form onSubmit={save} className="card max-w-2xl space-y-5 p-6">
        <div className="grid grid-cols-2 gap-4">
          <ImageUpload label="Logo" rounded onChange={() => {}} />
          <ImageUpload label="Cover image" initialPreview={form.image} onChange={(dataUrl) => setForm({ ...form, image: dataUrl })} />
        </div>
        <div>
          <label className="label">Restaurant name</label>
          <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="label">Cuisine</label>
          <input className="input" value={form.cuisine} onChange={(e) => setForm({ ...form, cuisine: e.target.value })} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Phone</label>
            <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="label">Email</label>
            <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="label">Address</label>
          <input className="input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="label">Opening time</label>
            <input type="time" className="input" value={form.openTime} onChange={(e) => setForm({ ...form, openTime: e.target.value })} />
          </div>
          <div>
            <label className="label">Closing time</label>
            <input type="time" className="input" value={form.closeTime} onChange={(e) => setForm({ ...form, closeTime: e.target.value })} />
          </div>
          <div>
            <label className="label">Delivery radius (km)</label>
            <input type="number" className="input" value={form.radius} onChange={(e) => setForm({ ...form, radius: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="label">Description</label>
          <textarea rows={3} className="input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <button type="submit" className="btn-primary">
          Save Changes
        </button>
      </form>
    </div>
  );
}
