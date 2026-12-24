import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { FiCheck, FiX, FiSearch } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';
import { useRestaurantOrders } from '../../hooks/useRestaurantOrders.js';
import { formatDate, formatCurrency } from '../../utils/format.js';
import EmptyState from '../../components/common/EmptyState.jsx';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';

const flow = { Pending: 'Accepted', Accepted: 'Preparing', Preparing: 'Ready', Ready: 'Picked Up', 'Picked Up': 'Delivered' };
const statusColor = {
  Pending: 'bg-mango-50 text-mango',
  Accepted: 'bg-chili-50 text-chili',
  Preparing: 'bg-purple-50 text-purple-600',
  Ready: 'bg-basil-50 text-basil',
  'Picked Up': 'bg-basil-50 text-basil',
  Delivered: 'bg-char/5 text-char/50',
  Cancelled: 'bg-chili-50 text-chili',
};
const tabs = ['All', 'Pending', 'Accepted', 'Preparing', 'Ready', 'Delivered', 'Cancelled'];

export default function RestaurantOrders() {
  const { user } = useAuth();
  const { orders, setStatus } = useRestaurantOrders();
  const [tab, setTab] = useState('All');
  const [query, setQuery] = useState('');
  const [rejectId, setRejectId] = useState(null);

  const restaurantId = user?.restaurantId || user?.id;
  const myOrders = orders.filter((o) => o.restaurantId === restaurantId);

  const advance = (id) => {
    const order = myOrders.find((o) => o.id === id);
    const next = flow[order.status];
    if (next) {
      setStatus(id, next);
      toast.success(`Order #${id} marked as ${next}`);
    }
  };

  const reject = () => {
    setStatus(rejectId, 'Cancelled');
    toast.error(`Order #${rejectId} rejected`);
    setRejectId(null);
  };

  const filtered = useMemo(() => {
    let list = tab === 'All' ? myOrders : myOrders.filter((o) => o.status === tab);
    if (query) list = list.filter((o) => o.customer.toLowerCase().includes(query.toLowerCase()) || o.id.toLowerCase().includes(query.toLowerCase()));
    return list;
  }, [myOrders, tab, query]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold">Orders</h1>
        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-card">
          <FiSearch className="text-char/40" size={15} />
          <input placeholder="Search orders…" value={query} onChange={(e) => setQuery(e.target.value)} className="bg-transparent text-sm outline-none" />
        </div>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${tab === t ? 'bg-char text-cream' : 'bg-white text-char/60'}`}>
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No orders in this stage" message="New orders will show up here as they come in." />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-separate border-spacing-y-3">
            <thead>
              <tr className="text-left text-xs font-semibold uppercase tracking-wide text-char/40">
                <th className="px-4">Order</th>
                <th className="px-4">Customer</th>
                <th className="px-4">Items</th>
                <th className="px-4">Placed</th>
                <th className="px-4">Total</th>
                <th className="px-4">Status</th>
                <th className="px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="card">
                  <td className="rounded-l-3xl px-4 py-4 text-sm font-semibold">#{o.id}</td>
                  <td className="px-4 py-4 text-sm">{o.customer}</td>
                  <td className="px-4 py-4 text-sm text-char/60">{o.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}</td>
                  <td className="px-4 py-4 text-xs text-char/50">{formatDate(o.placedOn)}</td>
                  <td className="px-4 py-4 text-sm font-bold">{formatCurrency(o.total)}</td>
                  <td className="px-4 py-4">
                    <span className={`badge ${statusColor[o.status]}`}>{o.status}</span>
                  </td>
                  <td className="rounded-r-3xl px-4 py-4 text-right">
                    {o.status === 'Pending' ? (
                      <div className="flex justify-end gap-2">
                        <button onClick={() => advance(o.id)} className="flex items-center gap-1 rounded-full bg-basil px-3 py-1.5 text-xs font-bold text-white">
                          <FiCheck size={12} /> Accept
                        </button>
                        <button onClick={() => setRejectId(o.id)} className="flex items-center gap-1 rounded-full bg-chili px-3 py-1.5 text-xs font-bold text-white">
                          <FiX size={12} /> Reject
                        </button>
                      </div>
                    ) : flow[o.status] ? (
                      <button onClick={() => advance(o.id)} className="rounded-full bg-char px-3 py-1.5 text-xs font-bold text-cream">
                        Mark as {flow[o.status]}
                      </button>
                    ) : (
                      <span className="text-xs text-char/30">No action</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog open={!!rejectId} title="Reject this order?" confirmLabel="Reject" danger onConfirm={reject} onCancel={() => setRejectId(null)} />
    </div>
  );
}
