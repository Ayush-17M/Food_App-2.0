import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from './AuthShell.jsx';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return toast.error('Enter your registered email');
    setLoading(true);
    setTimeout(() => {
      // Mock flow: skip a real emailed link and let them set a password
      // right away via /reset-password, prefilled with the email.
      setLoading(false);
      setSent(true);
      toast.success('Reset link "sent" — continue below');
    }, 400);
  };

  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Forgot your password?"
      subtitle="We'll help you set a new one."
      footer={
        <Link to="/login" className="font-semibold text-chili">
          Back to log in
        </Link>
      }
    >
      {sent ? (
        <div className="space-y-4">
          <div className="rounded-2xl bg-basil-50 p-4 text-sm text-basil">
            If an account exists for <strong>{email}</strong>, we've sent a reset link. Since this is a demo, you can continue right here.
          </div>
          <Link to={`/reset-password?email=${encodeURIComponent(email)}`} className="btn-primary w-full">
            Continue to reset password
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Email</label>
            <input type="email" className="input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Sending…' : 'Send Reset Link'}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
