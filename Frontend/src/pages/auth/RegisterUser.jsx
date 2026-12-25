import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from './AuthShell.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function RegisterUser() {
  const [form, setForm] = useState({ username: '', email: '', mobile: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { registerUser } = useAuth();
  const navigate = useNavigate();

  const onChange = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.mobile || !form.password) return toast.error('Please fill in all required fields');
    if (form.password.length < 8) return toast.error('Password must be at least 8 characters');
    setLoading(true);
    try {
      await registerUser(form);
      toast.success('Account created! Please log in.');
      navigate('/login');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Account creation failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Get started"
      title="Create your account"
      subtitle="Order from your favorite local spots in minutes."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-chili">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Username</label>
          <input className="input" placeholder="Ayushi Gupta" value={form.username} onChange={onChange('username')} required />
        </div>
        <div>
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="ayushi@gmail.com" value={form.email} onChange={onChange('email')} required />
        </div>
        <div>
          <label className="label">Mobile number</label>
          <input className="input" placeholder="+91 98765 43210" value={form.mobile} onChange={onChange('mobile')} required />
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Minimum 8 characters" value={form.password} onChange={onChange('password')} minLength={8} required />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Creating account…' : 'Create Account'}
        </button>
        <p className="text-center text-xs text-char/40">
          Own a restaurant?{' '}
          <Link to="/register/restaurant" className="font-semibold text-chili">
            Register it here
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
