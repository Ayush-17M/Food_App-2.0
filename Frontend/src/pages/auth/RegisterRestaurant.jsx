import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from './AuthShell.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function RegisterRestaurant() {
  const [form, setForm] = useState({ restaurantName: '', ownerName: '', email: '', mobile: '', restAddress: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { registerRestaurant } = useAuth();
  const navigate = useNavigate();

  const onChange = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Object.values(form).some((value) => !value.trim())) return toast.error('Please fill in all required fields');
    if (form.password.length < 8) return toast.error('Password must be at least 8 characters');
    setLoading(true);
    try {
      await registerRestaurant(form);
      toast.success('Restaurant account created! Please log in.');
      navigate('/login');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Restaurant registration failed.');
    } finally {
      setLoading(false);
    }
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
          <input className="input" placeholder="Restaurant name" value={form.restaurantName} onChange={onChange('restaurantName')} required />
        </div>
        <div>
          <label className="label">Owner name</label>
          <input className="input" placeholder="Owner name" value={form.ownerName} onChange={onChange('ownerName')} required />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Email</label>
            <input type="email" className="input" placeholder="owner@gmail.com" value={form.email} onChange={onChange('email')} required />
          </div>
          <div>
            <label className="label">Phone</label>
            <input className="input" placeholder="+91 98765 43210" value={form.mobile} onChange={onChange('mobile')} required />
          </div>
        </div>
        <div>
          <label className="label">Restaurant address</label>
          <input className="input" placeholder="Street, area, city" value={form.restAddress} onChange={onChange('restAddress')} required />
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Minimum 8 characters" value={form.password} onChange={onChange('password')} minLength={8} required />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Submitting…' : 'Create Restaurant Account'}
        </button>
      </form>
    </AuthShell>
  );
}
