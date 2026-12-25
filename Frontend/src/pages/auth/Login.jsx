import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from './AuthShell.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const roleHome = { USER: '/user/dashboard', RESTAURANT: '/restaurant/dashboard' };

export default function Login() {
  const [form, setForm] = useState({ accountType: 'USER', usernameOrEmail: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await login({
        ...form,
        usernameOrEmail: form.usernameOrEmail.trim(),
      });
      if (!result.success) return toast.error(result.message);
      toast.success(`Welcome back, ${result.user.name.split(' ')[0]}!`);
      navigate(roleHome[result.user.role] || '/user/dashboard');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Login to Forkline"
      subtitle="Choose your account type and enter your credentials."
      footer={
        <>
          New customer?{' '}
          <Link to="/register/user" className="font-semibold text-chili">
            Create a customer account
          </Link>
          <br />
          Restaurant owner?{' '}
          <Link to="/register/restaurant" className="font-semibold text-chili">
            Create a restaurant account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="accountType" className="label">
            Log in as
          </label>
          <select
            id="accountType"
            className="input"
            value={form.accountType}
            onChange={(e) => setForm({ ...form, accountType: e.target.value })}
          >
            <option value="USER">Customer</option>
            <option value="RESTAURANT">Restaurant</option>
          </select>
        </div>
        <div>
          <label htmlFor="usernameOrEmail" className="label">
            {form.accountType === 'USER' ? 'Username or email' : 'Restaurant name or email'}
          </label>
          <input
            id="usernameOrEmail"
            type="text"
            autoComplete="username"
            className="input"
            placeholder={form.accountType === 'USER' ? 'Username or email' : 'Restaurant name or email'}
            value={form.usernameOrEmail}
            onChange={(e) => setForm({ ...form, usernameOrEmail: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="password" className="label">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            className="input"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Signing in…' : 'Log In'}
        </button>
      </form>
    </AuthShell>
  );
}
