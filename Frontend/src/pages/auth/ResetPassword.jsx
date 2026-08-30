import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from './AuthShell.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const [email] = useState(params.get('email') || '');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return toast.error('Missing email — restart from Forgot Password');
    if (password.length < 8) return toast.error('Password must be at least 8 characters');
    if (password !== confirm) return toast.error('Passwords do not match');
    setLoading(true);
    setTimeout(() => {
      const result = resetPassword(email, password);
      setLoading(false);
      if (!result.success) return toast.error(result.message);
      toast.success('Password updated, please log in');
      navigate('/login');
    }, 400);
  };

  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Set a new password"
      subtitle={email ? `Resetting password for ${email}` : "Choose something secure you haven't used before."}
      footer={
        <Link to="/login" className="font-semibold text-chili">
          Back to log in
        </Link>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">New password</label>
          <input type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div>
          <label className="label">Confirm new password</label>
          <input type="password" className="input" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Updating…' : 'Update Password'}
        </button>
      </form>
    </AuthShell>
  );
}
