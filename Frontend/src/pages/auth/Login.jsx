import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import AuthShell from './AuthShell.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const roleHome = { USER: '/user/dashboard', RESTAURANT: '/restaurant/dashboard' };

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error('Enter your email and password');
    setLoading(true);
    setTimeout(() => {
      const result = login(form);
      setLoading(false);
      if (!result.success) return toast.error(result.message);
      toast.success(`Welcome back, ${result.user.name.split(' ')[0]}!`);
      navigate(roleHome[result.user.role] || '/user/dashboard');
    }, 400);
  };

  const demoLogin = (email, password) => {
    setLoading(true);
    setTimeout(() => {
      const result = login({ email, password });
      setLoading(false);
      if (!result.success) return toast.error(result.message);
      toast.success(`Welcome back, ${result.user.name.split(' ')[0]}!`);
      navigate(roleHome[result.user.role] || '/user/dashboard');
    }, 300);
  };

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Log in to Forkline"
      subtitle="Enter your details to keep the cravings coming."
      footer={
        <>
          New here?{' '}
          <Link to="/register" className="font-semibold text-chili">
            Create a customer account
          </Link>
          <br />
          <Link to="/register/restaurant" className="font-semibold text-chili">
            Register your restaurant
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Email</label>
          <div className="relative">
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-char/30" size={16} />
            <input type="email" className="input pl-11" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="label">Password</label>
            <Link to="/forgot-password" className="text-xs font-semibold text-chili">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-char/30" size={16} />
            <input type={showPw ? 'text' : 'password'} className="input pl-11 pr-11" placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-char/30">
              {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
          </div>
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Signing in…' : 'Log In'}
        </button>
      </form>

      <div className="mt-6 rounded-2xl bg-char/[0.03] p-3">
        <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-wide text-char/40">Quick demo access</p>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => demoLogin('aditi@example.com', 'password123')} className="rounded-xl bg-white py-2 text-xs font-semibold shadow-sm hover:text-chili">
            Customer demo
          </button>
          <button onClick={() => demoLogin('owner@basilandbone.com', 'password123')} className="rounded-xl bg-white py-2 text-xs font-semibold shadow-sm hover:text-chili">
            Restaurant demo
          </button>
        </div>
      </div>
    </AuthShell>
  );
}
