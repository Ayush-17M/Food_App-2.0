import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useAuth } from '../../context/AuthContext.jsx';
import { useRestaurantOrders } from '../../hooks/useRestaurantOrders.js';
import { formatCurrency } from '../../utils/format.js';

export default function RestaurantAnalytics() {
  const { user } = useAuth();
  const { orders } = useRestaurantOrders();
  const restaurantId = user?.restaurantId || user?.id;
  const myOrders = orders.filter((o) => o.restaurantId === restaurantId);

  const completed = myOrders.filter((o) => o.status === 'Delivered').length;
  const cancelled = myOrders.filter((o) => o.status === 'Cancelled').length;
  const pending = myOrders.filter((o) => !['Delivered', 'Cancelled'].includes(o.status)).length;
  const totalRevenue = myOrders.filter((o) => o.status === 'Delivered').reduce((sum, o) => sum + o.total, 0);
  const avgOrderValue = myOrders.length ? Math.round(myOrders.reduce((sum, o) => sum + o.total, 0) / myOrders.length) : 0;
  const salesData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));
    const dayOrders = myOrders.filter((order) => (
      order.status === 'Delivered' && new Date(order.placedOn).toDateString() === date.toDateString()
    ));
    return {
      day: date.toLocaleDateString(undefined, { weekday: 'short' }),
      sales: dayOrders.reduce((sum, order) => sum + order.total, 0),
    };
  });
  const foodOrderCounts = new Map();
  for (const order of myOrders) {
    for (const item of order.items) {
      foodOrderCounts.set(item.name, (foodOrderCounts.get(item.name) || 0) + (item.qty || item.quantity || 1));
    }
  }
  const popularFoods = [...foodOrderCounts.entries()]
    .map(([name, count]) => ({ name, orders: count }))
    .sort((a, b) => b.orders - a.orders)
    .slice(0, 5);

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold">Analytics</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Total Revenue', value: formatCurrency(totalRevenue) },
          { label: 'Completed Orders', value: completed },
          { label: 'Pending Orders', value: pending },
          { label: 'Cancelled Orders', value: cancelled },
        ].map((s) => (
          <div key={s.label} className="card p-4 text-center">
            <p className="font-display text-xl font-bold">{s.value}</p>
            <p className="mt-1 text-xs text-char/50">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="card p-5">
          <p className="mb-4 text-sm font-bold">Sales trend (this week)</p>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="4 4" stroke="#201A1610" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#20181280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#20181280' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
              <Line type="monotone" dataKey="sales" stroke="#E14434" strokeWidth={3} dot={{ r: 4, fill: '#E14434' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <p className="mb-4 text-sm font-bold">Most popular dishes</p>
          <div className="space-y-4">
            {popularFoods.map((f, idx) => (
              <div key={f.name}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium">{idx + 1}. {f.name}</span>
                  <span className="text-char/50">{f.orders} orders</span>
                </div>
                <div className="h-2 rounded-full bg-char/5">
                  <div className="h-2 rounded-full bg-mango" style={{ width: `${(f.orders / popularFoods[0].orders) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Avg. order value', value: formatCurrency(avgOrderValue) },
          { label: 'Repeat customers', value: '—' },
          { label: 'Cancellation rate', value: myOrders.length ? `${Math.round((cancelled / myOrders.length) * 100)}%` : '0%' },
          { label: 'Avg. prep time', value: '—' },
        ].map((s) => (
          <div key={s.label} className="card p-4 text-center">
            <p className="font-display text-xl font-bold">{s.value}</p>
            <p className="mt-1 text-xs text-char/50">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
