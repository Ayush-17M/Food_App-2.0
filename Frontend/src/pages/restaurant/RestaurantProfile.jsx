import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FiInfo, FiLock, FiMapPin, FiPhone, FiMail, FiGlobe } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';
import { useRestaurants } from '../../hooks/useRestaurants.js';
import ImageUpload from '../../components/common/ImageUpload.jsx';
import { apiRequest } from '../../utils/api.js';

const tabs = [
  { id: 'details', label: 'Restaurant details', icon: FiInfo },
  { id: 'password', label: 'Change password', icon: FiLock },
];

export default function RestaurantProfile() {
  const { user, updateUser } = useAuth();
  const { getById, updateRestaurant } = useRestaurants();
  const restaurantId = user?.restaurantId || user?.id;
  const restaurant = getById(restaurantId);
  const [tab, setTab] = useState('details');
  const [profileLoading, setProfileLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [form, setForm] = useState({
    restaurantName: restaurant?.restaurantName || user?.restaurantName || user?.name || '',
    cuisineType: restaurant?.cuisineType || '',
    mobile: user?.phone || '',
    email: user?.email || '',
    restAddress: restaurant?.restAddress || '',
    deliveryRadius: '6',
    description: '',
    coverImageUrl: restaurant?.coverImageUrl || '',
    logoUrl: '',
    website: '',
  });

  useEffect(() => {
    let active = true;
    if (restaurantId == null) {
      setProfileLoading(false);
      return () => { active = false; };
    }

    apiRequest(`/restaurant/${restaurantId}/profile`)
      .then((profile) => {
        if (!active) return;
        setForm({
          restaurantName: profile.restaurantName || '',
          cuisineType: profile.cuisineType || '',
          mobile: profile.mobile || '',
          email: profile.email || '',
          restAddress: profile.restAddress || '',
          deliveryRadius: profile.deliveryRadius || '6',
          description: profile.description || '',
          coverImageUrl: profile.coverImageUrl || '',
          logoUrl: profile.logoUrl || '',
          website: profile.website || '',
        });
      })
      .catch((error) => {
        if (active) toast.error(error instanceof Error ? error.message : 'Restaurant profile could not be loaded.');
      })
      .finally(() => {
        if (active) setProfileLoading(false);
      });

    return () => { active = false; };
  }, [restaurantId]);

  const updateField = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const updatePasswordField = (key) => (event) => {
    setPasswordForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const save = async (event) => {
    event.preventDefault();
    if (!form.restaurantName.trim()) return toast.error('Restaurant name is required');
    if (!form.restAddress.trim()) return toast.error('Restaurant address is required');
    if (restaurantId == null) return toast.error('Log in as a restaurant owner to edit this profile.');

    setSaving(true);
    try {
      const profile = await apiRequest(`/restaurant/${restaurantId}/profile`, {
        method: 'PUT',
        body: JSON.stringify(form),
      });
      setForm((current) => ({ ...current, ...profile }));
      updateUser({ name: profile.restaurantName, phone: profile.mobile, email: profile.email, restaurantName: profile.restaurantName });
      updateRestaurant(restaurantId, {
        restaurantName: profile.restaurantName,
        cuisineType: profile.cuisineType,
        restAddress: profile.restAddress,
        coverImageUrl: profile.coverImageUrl,
        logoUrl: profile.logoUrl,
      });
      toast.success('Restaurant profile updated');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Restaurant profile could not be saved.');
    } finally {
      setSaving(false);
    }
  };

  const changePassword = async (event) => {
    event.preventDefault();
    if (restaurantId == null) return toast.error('Log in as a restaurant owner to change the password.');
    if (passwordForm.newPassword.length < 8) return toast.error('New password must be at least 8 characters');
    if (passwordForm.newPassword !== passwordForm.confirmPassword) return toast.error('New passwords do not match');

    setChangingPassword(true);
    try {
      await apiRequest(`/restaurant/${restaurantId}/password`, {
        method: 'PUT',
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      });
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      toast.success('Password changed successfully');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Password could not be changed.');
    } finally {
      setChangingPassword(false);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="section-eyebrow">Business profile</p>
          <h1 className="mt-1 font-display text-2xl font-bold">Restaurant Profile</h1>
        </div>
      </div>

      <form onSubmit={tab === 'details' ? save : changePassword} className="space-y-6">
        <div className="card overflow-hidden">
          <div className="relative h-44 bg-char/[0.04] sm:h-52">
            {form.coverImageUrl ? (
              <img src={form.coverImageUrl} alt="" className="h-full w-full object-cover" />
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
              {form.logoUrl ? (
                <img src={form.logoUrl} alt={`${form.restaurantName} logo`} className="h-20 w-20 rounded-2xl border-4 border-white object-cover shadow-card" />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-chili text-xl font-bold text-white shadow-card">
                  {(form.restaurantName || 'R').charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          </div>

          <div className="px-4 pb-5 pt-12 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold">{form.restaurantName || 'Your Restaurant'}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-char/50">
                  <FiMapPin size={14} />
                  {form.restAddress || 'Add your restaurant address'}
                </p>
              </div>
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
                  <ImageUpload label="Restaurant logo" rounded initialPreview={form.logoUrl} onChange={(dataUrl) => setForm((current) => ({ ...current, logoUrl: dataUrl }))} />
                  <ImageUpload label="Cover image" initialPreview={form.coverImageUrl} onChange={(dataUrl) => setForm((current) => ({ ...current, coverImageUrl: dataUrl }))} />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Restaurant name</label>
                    <input className="input" value={form.restaurantName} onChange={updateField('restaurantName')} required />
                  </div>
                  <div>
                    <label className="label">Cuisine</label>
                    <input className="input" value={form.cuisineType} onChange={updateField('cuisineType')} placeholder="Italian, Indian, Cafe..." />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">
                      <span className="flex items-center gap-1.5"><FiPhone size={12} /> Phone</span>
                    </label>
                    <input className="input" value={form.mobile} onChange={updateField('mobile')} placeholder="+91 98765 43210" />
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
                    <input className="input" value={form.restAddress} onChange={updateField('restAddress')} placeholder="Street, area, city" required />
                  </div>
                  <div>
                    <label className="label">Delivery radius (km)</label>
                    <input type="number" min="1" className="input" value={form.deliveryRadius} onChange={updateField('deliveryRadius')} />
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

            {tab === 'password' && (
              <div className="max-w-xl space-y-5">
                <div>
                  <p className="text-sm font-bold">Change your password</p>
                  <p className="mt-1 text-xs text-char/50">Enter your current password and choose a new one.</p>
                </div>
                <div>
                  <label className="label">Current password</label>
                  <input
                    type="password"
                    autoComplete="current-password"
                    className="input"
                    value={passwordForm.currentPassword}
                    onChange={updatePasswordField('currentPassword')}
                    required
                  />
                </div>
                <div>
                  <label className="label">New password</label>
                  <input
                    type="password"
                    autoComplete="new-password"
                    minLength={8}
                    className="input"
                    value={passwordForm.newPassword}
                    onChange={updatePasswordField('newPassword')}
                    required
                  />
                </div>
                <div>
                  <label className="label">Confirm new password</label>
                  <input
                    type="password"
                    autoComplete="new-password"
                    minLength={8}
                    className="input"
                    value={passwordForm.confirmPassword}
                    onChange={updatePasswordField('confirmPassword')}
                    required
                  />
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end border-t border-char/5 pt-5">
              <button
                type="submit"
                disabled={tab === 'details' ? profileLoading || saving : changingPassword}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
              >
                {tab === 'details'
                  ? saving ? 'Saving…' : profileLoading ? 'Loading…' : 'Save Changes'
                  : changingPassword ? 'Updating…' : 'Change Password'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
