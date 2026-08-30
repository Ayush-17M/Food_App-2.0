import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from './AuthShell.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function RegisterRestaurant() {
  const [form, setForm] = useState({ restaurantName: '', name: '', email: '', phone: '', address: '', cuisine: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { registerRestaurant } = useAuth();
  const navigate = useNavigate();

  const onChange = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.restaurantName || !form.email || !form.password) return toast.error('Please fill in all required fields');
    if (form.password.length < 8) return toast.error('Password must be at least 8 characters');
    setLoading(true);
    setTimeout(() => {
      const result = registerRestaurant(form);
      setLoading(false);
      if (!result.success) return toast.error(result.message);
      toast.success('Restaurant registered! You can start adding your menu.');
      navigate('/restaurant/dashboard');
    }, 400);
  };

  return (
    <AuthShell
      eyebrow="Partner with us"
      title="Register your restaurant"
      subtitle="Reach thousands of hungry customers near you."
      footer={
        <>
          Already a partner?{' '}
          <Link to="/login" className="font-semibold text-chili">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Restaurant name</label>
          <input className="input" placeholder="Basil & Bone" value={form.restaurantName} onChange={onChange('restaurantName')} />
        </div>
        <div>
          <label className="label">Owner name</label>
          <input className="input" placeholder="Neha Kapoor" value={form.name} onChange={onChange('name')} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Email</label>
            <input type="email" className="input" placeholder="owner@restaurant.com" value={form.email} onChange={onChange('email')} />
          </div>
          <div>
            <label className="label">Phone</label>
            <input className="input" placeholder="+91 98765 43210" value={form.phone} onChange={onChange('phone')} />
          </div>
        </div>
        <div>
          <label className="label">Restaurant address</label>
          <input className="input" placeholder="Street, area, city" value={form.address} onChange={onChange('address')} />
        </div>
        <div>
          <label className="label">Primary cuisine</label>
          <input className="input" placeholder="North Indian, Chinese, etc." value={form.cuisine} onChange={onChange('cuisine')} />
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Minimum 8 characters" value={form.password} onChange={onChange('password')} />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Submitting…' : 'Create Restaurant Account'}
        </button>
      </form>
    </AuthShell>
  );
}
