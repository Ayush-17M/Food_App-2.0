import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { MdOutlineReceiptLong, MdOutlineAttachMoney, MdOutlineFastfood, MdOutlinePendingActions } from 'react-icons/md';
import { useAuth } from '../../context/AuthContext.jsx';
import { useRestaurantOrders } from '../../hooks/useRestaurantOrders.js';
import { useMenu } from '../../hooks/useMenu.js';
import { formatCurrency } from '../../utils/format.js';

const statusColor = {
  Pending: 'bg-mango-50 text-mango',
  Accepted: 'bg-chili-50 text-chili',
  Preparing: 'bg-purple-50 text-purple-600',
  Delivered: 'bg-basil-50 text-basil',
};

export default function DashboardHome() {
  const { user } = useAuth();
  const { orders } = useRestaurantOrders();
  const { foods } = useMenu();

  const restaurantId = user?.restaurantId || user?.id;
  const myOrders = orders.filter((o) => o.restaurantId === restaurantId);
  const myFoods = foods.filter((f) => f.restaurantId === restaurantId);
  const todayOrders = myOrders.filter((o) => new Date(o.placedOn).toDateString() === new Date().toDateString());
  const todayRevenue = todayOrders.reduce((sum, o) => sum + o.total, 0);
  const pending = myOrders.filter((o) => o.status === 'Pending').length;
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

  const stats = [
    { label: "Today's Orders", value: String(todayOrders.length), icon: MdOutlineReceiptLong, tint: 'bg-chili-50 text-chili' },
    { label: "Today's Revenue", value: formatCurrency(todayRevenue), icon: MdOutlineAttachMoney, tint: 'bg-basil-50 text-basil' },
    { label: 'Total Food Items', value: String(myFoods.length), icon: MdOutlineFastfood, tint: 'bg-mango-50 text-mango' },
    { label: 'Pending Orders', value: String(pending), icon: MdOutlinePendingActions, tint: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Good afternoon 👋</h1>
      <p className="mb-6 text-sm text-char/50">Here's how {user?.restaurantName || 'your restaurant'} is performing today.</p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-5">
            <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${s.tint}`}>
              <s.icon size={18} />
            </span>
            <p className="mt-3 font-display text-2xl font-bold">{s.value}</p>
            <p className="text-xs text-char/50">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="card p-5">
          <p className="mb-4 text-sm font-bold">Weekly sales</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="4 4" stroke="#201A1610" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#20181280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#20181280' }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: '#20181208' }} contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
              <Bar dataKey="sales" fill="#E14434" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <p className="mb-4 text-sm font-bold">Recent orders</p>
          <div className="space-y-3">
            {myOrders.slice(0, 4).map((o) => (
              <div key={o.id} className="flex items-center justify-between rounded-2xl bg-char/[0.03] p-3">
                <div>
                  <p className="text-xs font-semibold">{o.customer}</p>
                  <p className="text-[11px] text-char/40">#{o.id}</p>
                </div>
                <span className={`badge text-[10px] ${statusColor[o.status] || 'bg-char/5 text-char/60'}`}>{o.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
