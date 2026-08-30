import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiPhoneCall, FiMessageCircle, FiClock, FiArrowLeft } from 'react-icons/fi';
import { useOrders } from '../../hooks/useOrders.js';
import { deliveryPartners } from '../../data/deliveryPartners.js';
import { trackingSteps } from '../../data/orders.js';
import StatusTimeline from '../../components/order/StatusTimeline.jsx';
import MapView from '../../components/map/MapView.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';

export default function OrderTracking() {
  const { id } = useParams();
  const { getById, advanceOrderStatus } = useOrders();
  const order = getById(id);
  const [eta, setEta] = useState(28);

  // Simulate live status updates with a timer — no backend/WebSocket, just
  // frontend state ticking the order through the delivery pipeline.
  useEffect(() => {
    if (!order || ['Delivered', 'Cancelled'].includes(order.status)) return;
    const currentIndex = trackingSteps.indexOf(order.status);
    if (currentIndex === -1 || currentIndex >= trackingSteps.length - 1) return;

    const interval = setInterval(() => {
      const idx = trackingSteps.indexOf(order.status);
      const next = trackingSteps[idx + 1];
      if (next) advanceOrderStatus(order.id, next);
    }, 8000);

    return () => clearInterval(interval);
  }, [order?.status, order?.id]);

  useEffect(() => {
    const t = setInterval(() => setEta((prev) => Math.max(prev - 1, 2)), 15000);
    return () => clearInterval(t);
  }, []);

  if (!order) return <EmptyState title="Order not found" message="We couldn't find that order to track." />;

  const partner = deliveryPartners.find((p) => p.id === order.deliveryPartnerId) || deliveryPartners[0];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Link to="/user/orders" className="mb-1 inline-flex items-center gap-1.5 text-sm font-medium text-char/60 hover:text-chili">
            <FiArrowLeft size={14} /> All orders
          </Link>
          <h1 className="font-display text-2xl font-bold">Track your order</h1>
          <p className="text-sm text-char/50">#{order.id} · {order.restaurant}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div className="card p-6">
          <MapView label="Live delivery location" height={260} animated={!['Delivered', 'Cancelled'].includes(order.status)} />
          {order.status !== 'Cancelled' && order.status !== 'Delivered' && (
            <div className="mt-6 flex items-center gap-2 rounded-2xl bg-mango-50 px-4 py-3 text-sm font-semibold text-mango">
              <FiClock size={16} /> Arriving in approximately {eta} minutes
            </div>
          )}
          <div className="mt-6">
            <StatusTimeline currentStatus={order.status} />
          </div>
        </div>

        <div className="space-y-4">
          {order.status !== 'Cancelled' && (
            <div className="card p-5">
              <p className="mb-3 text-sm font-bold">Delivery partner</p>
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mango font-display font-bold text-char">{partner.initials}</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{partner.name}</p>
                  <p className="text-xs text-char/45">{partner.vehicle}</p>
                </div>
                <div className="flex gap-2">
                  <button className="flex h-9 w-9 items-center justify-center rounded-full bg-char/5 text-char/60">
                    <FiPhoneCall size={14} />
                  </button>
                  <button className="flex h-9 w-9 items-center justify-center rounded-full bg-char/5 text-char/60">
                    <FiMessageCircle size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="card p-5">
            <p className="mb-3 text-sm font-bold">Order details</p>
            <div className="space-y-1.5 text-sm text-char/60">
              {order.items.map((it, idx) => (
                <p key={idx}>{it.qty} × {it.name}</p>
              ))}
            </div>
            <div className="my-3 h-px bg-char/10" />
            <div className="space-y-1.5 text-sm text-char/60">
              <p><span className="font-semibold text-char">Delivery to:</span> {order.address}</p>
              <p><span className="font-semibold text-char">Payment:</span> {order.paymentMethod}</p>
              <p className="font-display text-base font-bold text-char">Total: ₹{order.total}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
