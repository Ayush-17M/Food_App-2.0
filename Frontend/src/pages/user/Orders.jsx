import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiDownload, FiRepeat, FiMapPin, FiEye, FiXCircle } from 'react-icons/fi';
import { useOrders } from '../../hooks/useOrders.js';
import { useCart } from '../../context/CartContext.jsx';
import { formatDate, formatCurrency } from '../../utils/format.js';
import EmptyState from '../../components/common/EmptyState.jsx';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';

const tabs = ['All', 'Current', 'Delivered', 'Cancelled'];

const statusColor = {
  Delivered: 'bg-basil-50 text-basil',
  'Out for Delivery': 'bg-mango-50 text-mango',
  Cancelled: 'bg-chili-50 text-chili',
  Preparing: 'bg-mango-50 text-mango',
  'Order Placed': 'bg-char/5 text-char/60',
  'Restaurant Accepted': 'bg-mango-50 text-mango',
  Ready: 'bg-basil-50 text-basil',
  'Picked Up': 'bg-basil-50 text-basil',
};

export default function Orders() {
  const [tab, setTab] = useState('All');
  const { orders, cancelOrder } = useOrders();
  const { addToCart } = useCart();
  const [cancelId, setCancelId] = useState(null);

  const filtered = useMemo(() => {
    if (tab === 'All') return orders;
    if (tab === 'Current') return orders.filter((o) => !['Delivered', 'Cancelled'].includes(o.status));
    return orders.filter((o) => o.status === tab);
  }, [orders, tab]);

  const reorder = (order) => {
    order.items.forEach((it) =>
      addToCart({ id: `${order.id}-${it.name}`, name: it.name, price: it.price, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80', restaurantName: order.restaurant, restaurantId: order.restaurantId }, it.qty)
    );
    toast.success('Items added to your cart');
  };

  const handleDownloadInvoice = (order) => {
    // Frontend-only mock invoice: generate a small text file client-side.
    const lines = [
      `Forkline — Invoice for ${order.id}`,
      `Restaurant: ${order.restaurant}`,
      `Date: ${formatDate(order.placedOn)}`,
      '',
      ...order.items.map((i) => `${i.qty} x ${i.name} — ${formatCurrency(i.price * i.qty)}`),
      '',
      `Subtotal: ${formatCurrency(order.subtotal)}`,
      `Delivery fee: ${formatCurrency(order.deliveryFee)}`,
      `Tax: ${formatCurrency(order.tax)}`,
      `Total: ${formatCurrency(order.total)}`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${order.id}-invoice.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Invoice downloaded');
  };

  return (
    <div>
      <h1 className="mb-2 font-display text-2xl font-bold">Your Orders</h1>
      <p className="mb-6 text-sm text-char/50">Track, reorder, or download invoices for past orders.</p>

      <div className="mb-6 flex gap-2 overflow-x-auto">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${tab === t ? 'bg-char text-cream' : 'bg-white text-char/60'}`}>
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No orders here yet" message="Once you place an order it'll show up in this tab." />
      ) : (
        <div className="space-y-4">
          {filtered.map((o) => (
            <div key={o.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display font-bold">{o.restaurant}</p>
                  <p className="text-xs text-char/45">#{o.id} · {formatDate(o.placedOn)}</p>
                </div>
                <span className={`badge ${statusColor[o.status] || 'bg-char/5 text-char/60'}`}>{o.status}</span>
              </div>

              <div className="mt-3 space-y-1 text-sm text-char/60">
                {o.items.map((it, idx) => (
                  <p key={idx}>{it.qty} × {it.name}</p>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-char/5 pt-4">
                <p className="font-display font-bold">{formatCurrency(o.total)}</p>
                <div className="flex flex-wrap gap-2">
                  <Link to={`/user/orders/${o.id}`} className="flex items-center gap-1.5 rounded-full bg-char/5 px-3 py-2 text-xs font-bold text-char/70 hover:bg-char/10">
                    <FiEye size={13} /> View details
                  </Link>
                  {!['Delivered', 'Cancelled'].includes(o.status) && (
                    <Link to={`/user/tracking/${o.id}`} className="flex items-center gap-1.5 rounded-full bg-chili-50 px-3 py-2 text-xs font-bold text-chili">
                      <FiMapPin size={13} /> Track order
                    </Link>
                  )}
                  <button onClick={() => reorder(o)} className="flex items-center gap-1.5 rounded-full bg-char/5 px-3 py-2 text-xs font-bold text-char/70 hover:bg-char/10">
                    <FiRepeat size={13} /> Reorder
                  </button>
                  <button onClick={() => handleDownloadInvoice(o)} className="flex items-center gap-1.5 rounded-full bg-char/5 px-3 py-2 text-xs font-bold text-char/70 hover:bg-char/10">
                    <FiDownload size={13} /> Invoice
                  </button>
                  {!['Delivered', 'Cancelled'].includes(o.status) && (
                    <button onClick={() => setCancelId(o.id)} className="flex items-center gap-1.5 rounded-full bg-chili-50 px-3 py-2 text-xs font-bold text-chili">
                      <FiXCircle size={13} /> Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!cancelId}
        title="Cancel this order?"
        message="This action cannot be undone."
        confirmLabel="Cancel order"
        danger
        onConfirm={() => {
          cancelOrder(cancelId);
          setCancelId(null);
          toast.success('Order cancelled');
        }}
        onCancel={() => setCancelId(null)}
      />
    </div>
  );
}
