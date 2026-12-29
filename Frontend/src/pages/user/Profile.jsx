import { useState } from 'react';
import toast from 'react-hot-toast';
import { FiUser, FiMapPin, FiLock, FiCreditCard, FiTrash2, FiPlus } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';
import { useOrders } from '../../hooks/useOrders.js';
import { useAddresses } from '../../hooks/useAddresses.js';
import { formatDate, formatCurrency } from '../../utils/format.js';
import { apiRequest } from '../../utils/api.js';
import ImageUpload from '../../components/common/ImageUpload.jsx';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';

const tabs = [
  { id: 'personal', label: 'Personal Info', icon: FiUser },
  { id: 'addresses', label: 'Addresses', icon: FiMapPin },
  { id: 'security', label: 'Change Password', icon: FiLock },
  { id: 'payments', label: 'Payment History', icon: FiCreditCard },
];

export default function Profile() {
  const { user, updateUser, logout, deleteAccount } = useAuth();
  const { orders } = useOrders();
  const { addresses, addAddress, deleteAddress } = useAddresses();
  const [tab, setTab] = useState('personal');
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [showDelete, setShowDelete] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddress, setNewAddress] = useState({ label: '', line: '' });
  const [deleteAddrId, setDeleteAddrId] = useState(null);

  const saveProfile = (e) => {
    e.preventDefault();
    updateUser(form);
    toast.success('Profile updated');
  };

  const saveProfileImage = async (image) => {
    if (user?.id == null) {
      throw new Error('Log in to save your profile picture.');
    }

    await apiRequest(`/users/${user.id}/profile-image`, {
      method: 'PUT',
      body: JSON.stringify({ image }),
    });
    updateUser({ avatar: image });
    toast.success(image ? 'Profile picture saved' : 'Profile picture removed');
  };

  const changePassword = (e) => {
    e.preventDefault();
    if (pwForm.next.length < 8) return toast.error('New password must be at least 8 characters');
    if (pwForm.next !== pwForm.confirm) return toast.error('Passwords do not match');
    setPwForm({ current: '', next: '', confirm: '' });
    toast.success('Password changed');
  };

  const submitAddress = () => {
    if (!newAddress.label || !newAddress.line) return toast.error('Fill in both fields');
    addAddress(newAddress);
    setNewAddress({ label: '', line: '' });
    setShowAddForm(false);
    toast.success('Address added');
  };

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold">Profile</h1>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`flex shrink-0 items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium transition ${tab === t.id ? 'bg-char text-cream' : 'bg-white text-char/60 hover:bg-char/5'}`}>
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </aside>

        <div className="card p-6">
          {tab === 'personal' && (
            <form onSubmit={saveProfile} className="max-w-md space-y-4">
              <ImageUpload label="Profile picture" rounded initialPreview={user?.avatar} onChange={saveProfileImage} />
              <div>
                <label className="label">Full name</label>
                <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="label">Email</label>
                <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label className="label">Mobile number</label>
                <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" />
              </div>
              <button type="submit" className="btn-primary">
                Save Changes
              </button>

              <div className="mt-8 rounded-2xl border border-chili/20 bg-chili-50 p-4">
                <p className="text-sm font-semibold text-chili">Danger zone</p>
                <p className="mt-1 text-xs text-char/50">Deleting your account is permanent and cannot be undone.</p>
                <button type="button" onClick={() => setShowDelete(true)} className="mt-3 flex items-center gap-1.5 text-sm font-bold text-chili">
                  <FiTrash2 size={14} /> Delete Account
                </button>
              </div>
            </form>
          )}

          {tab === 'addresses' && (
            <div className="space-y-3">
              {addresses.map((a) => (
                <div key={a.id} className="flex items-start justify-between rounded-2xl border border-char/10 p-4">
                  <div>
                    <p className="text-sm font-semibold">{a.label}</p>
                    <p className="text-xs text-char/50">{a.line}</p>
                  </div>
                  <div className="flex gap-2 text-char/30">
                    <button onClick={() => setDeleteAddrId(a.id)} className="hover:text-chili">
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}

              {showAddForm ? (
                <div className="space-y-3 rounded-2xl bg-char/[0.03] p-4">
                  <input className="input" placeholder="Label (e.g. Home, Work)" value={newAddress.label} onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })} />
                  <input className="input" placeholder="Full address" value={newAddress.line} onChange={(e) => setNewAddress({ ...newAddress, line: e.target.value })} />
                  <div className="flex gap-2">
                    <button onClick={submitAddress} className="btn-primary !py-2.5 text-sm">
                      Save address
                    </button>
                    <button onClick={() => setShowAddForm(false)} className="btn-ghost">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button onClick={() => setShowAddForm(true)} className="btn-secondary">
                  <FiPlus size={14} /> Add new address
                </button>
              )}
            </div>
          )}

          {tab === 'security' && (
            <form onSubmit={changePassword} className="max-w-md space-y-4">
              <div>
                <label className="label">Current password</label>
                <input type="password" className="input" value={pwForm.current} onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })} />
              </div>
              <div>
                <label className="label">New password</label>
                <input type="password" className="input" value={pwForm.next} onChange={(e) => setPwForm({ ...pwForm, next: e.target.value })} />
              </div>
              <div>
                <label className="label">Confirm new password</label>
                <input type="password" className="input" value={pwForm.confirm} onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })} />
              </div>
              <button type="submit" className="btn-primary">
                Update Password
              </button>
            </form>
          )}

          {tab === 'payments' && (
            orders.length === 0 ? (
              <EmptyState title="No payment history yet" message="Your completed orders will show up here." />
            ) : (
              <div className="space-y-3">
                {orders.map((o) => (
                  <div key={o.id} className="flex items-center justify-between rounded-2xl border border-char/10 p-4 text-sm">
                    <div>
                      <p className="font-semibold">{o.restaurant}</p>
                      <p className="text-xs text-char/45">{o.paymentMethod} · {formatDate(o.placedOn)}</p>
                    </div>
                    <p className="font-display font-bold">{formatCurrency(o.total)}</p>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </div>

      <ConfirmDialog
        open={showDelete}
        title="Delete your account?"
        message="This will permanently remove your profile, order history, and saved addresses."
        confirmLabel="Delete Account"
        danger
        onConfirm={() => {
          setShowDelete(false);
          toast.success('Account deleted');
          deleteAccount();
        }}
        onCancel={() => setShowDelete(false)}
      />

      <ConfirmDialog
        open={!!deleteAddrId}
        title="Remove this address?"
        confirmLabel="Remove"
        danger
        onConfirm={() => {
          deleteAddress(deleteAddrId);
          setDeleteAddrId(null);
          toast.success('Address removed');
        }}
        onCancel={() => setDeleteAddrId(null)}
      />
    </div>
  );
}
