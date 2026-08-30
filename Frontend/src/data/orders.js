export const trackingSteps = ['Order Placed', 'Restaurant Accepted', 'Preparing', 'Ready', 'Picked Up', 'Out for Delivery', 'Delivered'];

// Seed order history so Orders/Tracking pages have something to show the
// very first time the app runs, before the user places any real orders.
export const seedOrders = [
  {
    id: 'ORD10231',
    restaurantId: 'r5',
    restaurant: 'Biryani Junction',
    items: [{ name: 'Chicken Biryani', qty: 2, price: 260 }, { name: 'Gulab Jamun', qty: 1, price: 90 }],
    subtotal: 610,
    deliveryFee: 30,
    tax: 32,
    total: 672,
    status: 'Delivered',
    placedOn: '2026-08-20T19:32:00',
    address: 'Flat 4B, Sunrise Apartments, Boring Road, Patna',
    paymentMethod: 'UPI',
    deliveryPartnerId: 'dp1',
  },
  {
    id: 'ORD10256',
    restaurantId: 'r4',
    restaurant: 'Slice House Pizzeria',
    items: [{ name: 'Margherita Pizza', qty: 1, price: 249 }, { name: 'Cheese Burger', qty: 1, price: 180 }],
    subtotal: 429,
    deliveryFee: 0,
    tax: 21,
    total: 450,
    status: 'Out for Delivery',
    placedOn: '2026-08-27T13:05:00',
    address: 'Flat 4B, Sunrise Apartments, Boring Road, Patna',
    paymentMethod: 'Card',
    deliveryPartnerId: 'dp2',
  },
  {
    id: 'ORD10201',
    restaurantId: 'r3',
    restaurant: 'Wok This Way',
    items: [{ name: 'Veg Hakka Noodles', qty: 2, price: 190 }],
    subtotal: 380,
    deliveryFee: 35,
    tax: 19,
    total: 434,
    status: 'Cancelled',
    placedOn: '2026-08-15T20:10:00',
    address: 'Office - 2nd Floor, Fraser Road, Patna',
    paymentMethod: 'Cash on Delivery',
    deliveryPartnerId: null,
  },
];

// Seed order queue shown on the restaurant side (Basil & Bone, r1).
export const seedRestaurantOrders = [
  { id: 'ORD20011', restaurantId: 'r1', customer: 'Aditi Sharma', items: [{ name: 'Butter Chicken', qty: 1, price: 320 }, { name: 'Naan', qty: 2, price: 45 }], total: 410, status: 'Pending', placedOn: '2026-08-27T14:02:00', address: 'Flat 4B, Sunrise Apartments, Boring Road, Patna' },
  { id: 'ORD20010', restaurantId: 'r1', customer: 'Rohan Verma', items: [{ name: 'Paneer Tikka', qty: 2, price: 180 }], total: 360, status: 'Preparing', placedOn: '2026-08-27T13:40:00', address: '2nd Floor, Fraser Road, Patna' },
  { id: 'ORD20009', restaurantId: 'r1', customer: 'Kavya Nair', items: [{ name: 'Dal Makhani', qty: 1, price: 220 }, { name: 'Jeera Rice', qty: 1, price: 70 }], total: 290, status: 'Accepted', placedOn: '2026-08-27T13:12:00', address: 'Kankarbagh, Patna' },
  { id: 'ORD20005', restaurantId: 'r1', customer: 'Imran Khan', items: [{ name: 'Gulab Jamun', qty: 3, price: 90 }], total: 270, status: 'Delivered', placedOn: '2026-08-26T20:55:00', address: 'Bailey Road, Patna' },
];

export const salesData = [
  { day: 'Mon', sales: 4200 }, { day: 'Tue', sales: 3800 }, { day: 'Wed', sales: 5100 },
  { day: 'Thu', sales: 4700 }, { day: 'Fri', sales: 6200 }, { day: 'Sat', sales: 8100 }, { day: 'Sun', sales: 7300 },
];

export const revenueTrend = [
  { month: 'Mar', revenue: 42000 }, { month: 'Apr', revenue: 48000 }, { month: 'May', revenue: 51000 },
  { month: 'Jun', revenue: 55000 }, { month: 'Jul', revenue: 61000 }, { month: 'Aug', revenue: 67000 },
];

export const popularFoods = [
  { name: 'Butter Chicken', orders: 214 },
  { name: 'Gulab Jamun', orders: 178 },
  { name: 'Dal Makhani', orders: 152 },
  { name: 'Paneer Tikka', orders: 121 },
];
