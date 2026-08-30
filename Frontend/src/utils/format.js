export function formatDate(iso, opts = { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) {
  return new Date(iso).toLocaleString('en-IN', opts);
}

export function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function generateId(prefix = 'id') {
  return `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}`;
}
