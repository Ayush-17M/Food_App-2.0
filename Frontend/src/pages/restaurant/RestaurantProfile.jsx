import { useState } from 'react';
import toast from 'react-hot-toast';
import { FiClock, FiInfo, FiMapPin, FiPhone, FiMail, FiGlobe, FiCheck } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';
import { useRestaurants } from '../../hooks/useRestaurants.js';
import ImageUpload from '../../components/common/ImageUpload.jsx';

const tabs = [
  { id: 'details', label: 'Restaurant details', icon: FiInfo },
  { id: 'hours', label: 'Opening hours', icon: FiClock },
];

export default function RestaurantProfile() {
  const { user, updateUser } = useAuth();
  const { getById, updateRestaurant } = useRestaurants();
  const restaurantId = user?.restaurantId || user?.id;
  const restaurant = getById(restaurantId);
  const profileKey = `forkline_restaurant_profile_${restaurantId || 'guest'}`;

  let savedProfile = {};
  try {
    savedProfile = JSON.parse(localStorage.getItem(profileKey) || '{}');
  } catch {
    savedProfile = {};
  }

  const [tab, setTab] = useState('details');
  const [open, setOpen] = useState(savedProfile.open ?? restaurant?.open ?? true);
  const [form, setForm] = useState({
    name: savedProfile.name || restaurant?.name || user?.restaurantName || user?.name || '',
    cuisine: savedProfile.cuisine || restaurant?.cuisine || '',
    phone: savedProfile.phone || user?.phone || '',
    email: savedProfile.email || user?.email || '',
    location: savedProfile.location || restaurant?.location || '',
    openTime: savedProfile.openTime || '11:00',
    closeTime: savedProfile.closeTime || '23:00',
    radius: savedProfile.radius || '6',
    description: savedProfile.description || 'Fresh ingredients, bold flavours, and comfort food made with care.',
    image: savedProfile.image || restaurant?.image || '',
    logo: savedProfile.logo || '',
    website: savedProfile.website || '',
  });

  const updateField = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const save = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return toast.error('Restaurant name is required');
    if (!form.location.trim()) return toast.error('Restaurant address is required');

    const profile = { ...form, open };
    try {
      localStorage.setItem(profileKey, JSON.stringify(profile));
    } catch {
      toast.error('Profile could not be saved locally');
      return;
    }

    updateUser({ name: form.name, phone: form.phone, email: form.email, restaurantName: form.name });
    updateRestaurant(restaurantId, {
      name: form.name,
      cuisine: form.cuisine,
      location: form.location,
      image: form.image,
      open,
    });
    toast.success('Restaurant profile updated');
  };

  const toggleOpen = () => {
    setOpen((current) => {
      const next = !current;
      toast.success(next ? 'Restaurant marked as Open' : 'Restaurant marked as Closed');
      return next;
    });
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="section-eyebrow">Business profile</p>
          <h1 className="mt-1 font-display text-2xl font-bold">Restaurant Profile</h1>
        </div>
        <button
          type="button"
          onClick={toggleOpen}
          className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${open ? 'bg-basil-50 text-basil' : 'bg-chili-50 text-chili'}`}
        >
          <span className={`h-2 w-2 rounded-full ${open ? 'bg-basil' : 'bg-chili'}`} />
          {open ? 'Currently Open' : 'Currently Closed'}
        </button>
      </div>

      <form onSubmit={save} className="space-y-6">
        <div className="card overflow-hidden">
          <div className="relative h-44 bg-char/[0.04] sm:h-52">
            {form.image ? (
              <img src={form.image} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-r from-chili/10 via-mango/10 to-basil/10">
                <div className="text-center">
                  <FiMapPin className="mx-auto text-char/30" size={30} />
                  <p className="mt-2 text-xs font-medium text-char/40">Add a cover image</p>
                </div>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-char/40 to-transparent" />
            <div className="absolute bottom-4 left-4 sm:left-6">
              {form.logo ? (
                <img src={form.logo} alt={`${form.name} logo`} className="h-20 w-20 rounded-2xl border-4 border-white object-cover shadow-card" />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-chili text-xl font-bold text-white shadow-card">
                  {(form.name || 'R').charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          </div>

          <div className="px-4 pb-5 pt-12 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold">{form.name || 'Your Restaurant'}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-char/50">
                  <FiMapPin size={14} />
                  {form.location || 'Add your restaurant address'}
                </p>
              </div>
              <span className={`badge ${open ? 'bg-basil-50 text-basil' : 'bg-char/5 text-char/50'}`}>
                {open ? <FiCheck size={12} /> : null}
                {open ? 'Accepting orders' : 'Not accepting orders'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[210px_1fr]">
          <aside className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex shrink-0 items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium transition ${tab === item.id ? 'bg-char text-cream' : 'bg-white text-char/60 hover:bg-char/5'}`}
              >
                <item.icon size={15} />
                {item.label}
              </button>
            ))}
          </aside>

          <div className="card p-5 sm:p-6">
            {tab === 'details' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <ImageUpload label="Restaurant logo" rounded initialPreview={form.logo} onChange={(dataUrl) => setForm((current) => ({ ...current, logo: dataUrl }))} />
                  <ImageUpload label="Cover image" initialPreview={form.image} onChange={(dataUrl) => setForm((current) => ({ ...current, image: dataUrl }))} />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Restaurant name</label>
                    <input className="input" value={form.name} onChange={updateField('name')} required />
                  </div>
                  <div>
                    <label className="label">Cuisine</label>
                    <input className="input" value={form.cuisine} onChange={updateField('cuisine')} placeholder="Italian, Indian, Cafe..." />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">
                      <span className="flex items-center gap-1.5"><FiPhone size={12} /> Phone</span>
                    </label>
                    <input className="input" value={form.phone} onChange={updateField('phone')} placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <label className="label">
                      <span className="flex items-center gap-1.5"><FiMail size={12} /> Email</span>
                    </label>
                    <input type="email" className="input" value={form.email} onChange={updateField('email')} />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_180px]">
                  <div>
                    <label className="label">
                      <span className="flex items-center gap-1.5"><FiMapPin size={12} /> Address</span>
                    </label>
                    <input className="input" value={form.location} onChange={updateField('location')} placeholder="Street, area, city" required />
                  </div>
                  <div>
                    <label className="label">Delivery radius (km)</label>
                    <input type="number" min="1" className="input" value={form.radius} onChange={updateField('radius')} />
                  </div>
                </div>

                <div>
                  <label className="label">
                    <span className="flex items-center gap-1.5"><FiGlobe size={12} /> Website</span>
                  </label>
                  <input type="url" className="input" value={form.website} onChange={updateField('website')} placeholder="https://yourrestaurant.com" />
                </div>

                <div>
                  <label className="label">Description</label>
                  <textarea rows={4} className="input resize-none" value={form.description} onChange={updateField('description')} />
                </div>
              </div>
            )}

            {tab === 'hours' && (
              <div className="max-w-xl space-y-5">
                <div>
                  <p className="text-sm font-bold">Daily opening hours</p>
                  <p className="mt-1 text-xs text-char/50">Set the hours customers can place orders.</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Opening time</label>
                    <input type="time" className="input" value={form.openTime} onChange={updateField('openTime')} />
                  </div>
                  <div>
                    <label className="label">Closing time</label>
                    <input type="time" className="input" value={form.closeTime} onChange={updateField('closeTime')} />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={toggleOpen}
                  className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${open ? 'border-basil/20 bg-basil-50' : 'border-char/10 bg-char/[0.02]'}`}
                >
                  <span>
                    <span className="block text-sm font-bold">Accepting orders</span>
                    <span className="mt-0.5 block text-xs text-char/50">{open ? 'Your restaurant is visible and available.' : 'Temporarily pause incoming orders.'}</span>
                  </span>
                  <span className={`flex h-6 w-11 items-center rounded-full p-0.5 transition ${open ? 'justify-end bg-basil' : 'justify-start bg-char/20'}`}>
                    <span className="h-5 w-5 rounded-full bg-white shadow" />
                  </span>
                </button>
              </div>
            )}

            <div className="mt-6 flex justify-end border-t border-char/5 pt-5">
              <button type="submit" className="btn-primary">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
