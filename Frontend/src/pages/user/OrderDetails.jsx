import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import { useOrders } from '../../hooks/useOrders.js';
import { formatDate, formatCurrency } from '../../utils/format.js';
import EmptyState from '../../components/common/EmptyState.jsx';

const statusColor = {
  Delivered: 'bg-basil-50 text-basil',
  Cancelled: 'bg-chili-50 text-chili',
};

export default function OrderDetails() {
  const { id } = useParams();
  const { getById } = useOrders();
  const order = getById(id);

  if (!order) return <EmptyState title="Order not found" message="We couldn't find that order." />;

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/user/orders" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-char/60 hover:text-chili">
        <FiArrowLeft size={14} /> Back to orders
      </Link>

      <div className="card p-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-basil-50 text-basil">
          <FiCheckCircle size={26} />
        </span>
        <h1 className="mt-4 font-display text-2xl font-bold">Order confirmed!</h1>
        <p className="mt-1 text-sm text-char/50">Thanks for ordering from {order.restaurant}.</p>
        <span className={`badge mt-4 inline-flex ${statusColor[order.status] || 'bg-chili-50 text-chili'}`}>{order.status}</span>
      </div>

      <div className="card mt-6 p-6">
        <div className="flex items-center justify-between border-b border-char/5 pb-4">
          <div>
            <p className="text-xs text-char/40">Order ID</p>
            <p className="font-display font-bold">#{order.id}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-char/40">Placed on</p>
            <p className="text-sm font-semibold">{formatDate(order.placedOn)}</p>
          </div>
        </div>

        <div className="space-y-2 border-b border-char/5 py-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-char/40">Items</p>
          {order.items.map((it, idx) => (
            <div key={idx} className="flex justify-between text-sm text-char/70">
              <span>{it.qty} × {it.name}</span>
              <span>{formatCurrency(it.price * it.qty)}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2 border-b border-char/5 py-4 text-sm">
          <div className="flex justify-between text-char/60"><span>Subtotal</span><span>{formatCurrency(order.subtotal)}</span></div>
          <div className="flex justify-between text-char/60"><span>Delivery fee</span><span>{order.deliveryFee === 0 ? 'FREE' : formatCurrency(order.deliveryFee)}</span></div>
          <div className="flex justify-between text-char/60"><span>Tax</span><span>{formatCurrency(order.tax)}</span></div>
          <div className="flex justify-between font-display text-base font-bold text-char"><span>Total</span><span>{formatCurrency(order.total)}</span></div>
        </div>

        <div className="space-y-1.5 py-4 text-sm text-char/60">
          <p className="flex items-start gap-2">
            <FiMapPin size={14} className="mt-0.5 shrink-0 text-chili" /> {order.address}
          </p>
          <p><span className="font-semibold text-char">Payment method:</span> {order.paymentMethod}</p>
        </div>

        {!['Delivered', 'Cancelled'].includes(order.status) && (
          <Link to={`/user/tracking/${order.id}`} className="btn-primary mt-2 w-full">
            Track this order
          </Link>
        )}
      </div>
    </div>
  );
}
