import { lazy, Suspense, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiPlus, FiCheck, FiCreditCard, FiSmartphone, FiDollarSign, FiHome, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../../context/CartContext.jsx';
import { useDeliveryAddress } from '../../context/DeliveryAddressContext.jsx';
import { useOrders } from '../../hooks/useOrders.js';
import { useAddresses } from '../../hooks/useAddresses.js';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';

const AddressMapPicker = lazy(() => import('../../components/map/AddressMapPicker.jsx'));

const paymentMethods = [
  { id: 'UPI', label: 'UPI', icon: FiSmartphone },
  { id: 'Card', label: 'Card', icon: FiCreditCard },
  { id: 'Net Banking', label: 'Net Banking', icon: FiDollarSign },
  { id: 'Cash on Delivery', label: 'Cash on Delivery', icon: FiHome },
];

export default function Checkout() {
  const { items, totals, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const {
    addresses,
    loading: addressesLoading,
    loadError: addressesError,
    addAddress,
    deleteAddress,
  } = useAddresses();
  const { selectedAddressId, selectDeliveryAddress } = useDeliveryAddress();
  const [payment, setPayment] = useState('UPI');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddress, setNewAddress] = useState({ label: '', line: '' });
  const [deleteId, setDeleteId] = useState(null);
  const [placing, setPlacing] = useState(false);
  const [savingAddress, setSavingAddress] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (addressesLoading || addressesError) return;
    if (addresses.some((address) => address.id === selectedAddressId)) return;
    selectDeliveryAddress(addresses[0]?.id ?? null, addresses[0]?.label ?? null);
  }, [addresses, addressesError, addressesLoading, selectedAddressId]);

  const addAddressHandler = async () => {
    if (!newAddress.label.trim() || !newAddress.line.trim()) return toast.error('Fill in the address details');
    setSavingAddress(true);
    try {
      const address = await addAddress(newAddress);
      selectDeliveryAddress(address.id, address.label);
      setNewAddress({ label: '', line: '' });
      setShowAddForm(false);
      toast.success('Address saved');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not save address');
    } finally {
      setSavingAddress(false);
    }
  };

  const confirmDeleteAddress = async () => {
    try {
      const remaining = await deleteAddress(deleteId);
      if (selectedAddressId === deleteId) {
        selectDeliveryAddress(remaining[0]?.id ?? null, remaining[0]?.label ?? null);
      }
      setDeleteId(null);
      toast.success('Address removed');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not remove address');
    }
  };

  const handlePlaceOrder = () => {
    if (items.length === 0) return toast.error('Your cart is empty');
    if (!selectedAddressId) return toast.error('Select a delivery address');
    const address = addresses.find((a) => a.id === selectedAddressId);
    if (!address) return toast.error('Select a saved delivery address');
    setPlacing(true);
    const restaurantId = items[0]?.restaurantId;
    const restaurantName = items[0]?.restaurantName;

    setTimeout(() => {
      const order = placeOrder({
        restaurantId,
        restaurant: restaurantName,
        items: items.map((i) => ({ name: i.name, qty: i.quantity, price: i.price })),
        subtotal: totals.subtotal,
        deliveryFee: totals.deliveryFee,
        tax: totals.tax,
        total: totals.total,
        address: `${address.label} — ${address.line}`,
        paymentMethod: payment,
      });
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/user/orders/${order.id}`);
      setPlacing(false);
    }, 900);
  };

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold">Checkout</h1>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="card p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-bold">Delivery address</p>
              <button onClick={() => setShowAddForm(!showAddForm)} className="flex items-center gap-1 text-xs font-semibold text-chili">
                <FiPlus size={14} /> Add new
              </button>
            </div>

            {showAddForm && (
              <div className="mb-4 space-y-3 rounded-2xl bg-char/[0.03] p-4">
                <input className="input" maxLength={40} placeholder="Label (e.g. Home, Work)" value={newAddress.label} onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })} />
                <Suspense fallback={<div className="flex h-[280px] items-center justify-center rounded-2xl bg-char/[0.03] text-sm text-char/50">Loading map…</div>}>
                  <AddressMapPicker
                    location={newAddress}
                    onLocationSelect={(location) => setNewAddress((current) => ({ ...current, ...location }))}
                    onAddressSuggestion={(suggestion) => setNewAddress((current) => ({ ...current, ...suggestion }))}
                  />
                </Suspense>
                <input className="input" maxLength={500} placeholder="Full address" value={newAddress.line} onChange={(e) => setNewAddress({ ...newAddress, line: e.target.value })} />
                <button type="button" onClick={addAddressHandler} disabled={savingAddress} className="btn-primary w-full !py-2.5 text-sm">
                  {savingAddress ? 'Saving…' : 'Save address'}
                </button>
              </div>
            )}

            <div className="space-y-3">
              {addressesLoading && <p className="text-sm text-char/50">Loading saved addresses…</p>}
              {addressesError && <p className="text-sm text-chili" role="alert">{addressesError}</p>}
              {!addressesLoading && !addressesError && addresses.length === 0 && (
                <p className="text-sm text-char/50">No saved addresses yet. Add one to continue.</p>
              )}
              {addresses.map((a) => (
                <label key={a.id} className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition ${selectedAddressId === a.id ? 'border-chili bg-chili-50' : 'border-char/10'}`}>
                  <input type="radio" checked={selectedAddressId === a.id} onChange={() => selectDeliveryAddress(a.id, a.label)} className="mt-1 h-4 w-4 accent-chili" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{a.label}</p>
                    <p className="text-xs text-char/50">{a.line}</p>
                  </div>
                  <div className="flex gap-2 text-char/30">
                    <button onClick={(e) => { e.preventDefault(); setDeleteId(a.id); }} title="Delete">
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <p className="mb-4 text-sm font-bold">Payment method</p>
            <div className="grid grid-cols-2 gap-3">
              {paymentMethods.map((m) => (
                <button key={m.id} onClick={() => setPayment(m.id)} className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${payment === m.id ? 'border-chili bg-chili-50' : 'border-char/10 hover:border-char/20'}`}>
                  <m.icon size={18} className={payment === m.id ? 'text-chili' : 'text-char/40'} />
                  <span className="text-sm font-semibold">{m.label}</span>
                  {payment === m.id && <FiCheck className="ml-auto text-chili" size={16} />}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-char/40">This is a mock payment confirmation — no real payment gateway is used.</p>
          </div>
        </div>

        <div className="h-fit space-y-4">
          <div className="card p-5">
            <p className="mb-3 text-sm font-bold">Order summary</p>
            <div className="max-h-52 space-y-2 overflow-y-auto text-sm">
              {items.map((i) => (
                <div key={i.id} className="flex justify-between text-char/60">
                  <span>{i.quantity} × {i.name}</span>
                  <span>₹{i.price * i.quantity}</span>
                </div>
              ))}
            </div>
            <div className="my-3 h-px bg-char/10" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-char/60"><span>Subtotal</span><span>₹{totals.subtotal}</span></div>
              <div className="flex justify-between text-char/60"><span>Delivery</span><span>{totals.deliveryFee === 0 ? 'FREE' : `₹${totals.deliveryFee}`}</span></div>
              <div className="flex justify-between text-char/60"><span>Tax</span><span>₹{totals.tax}</span></div>
              <div className="flex justify-between font-display text-base font-bold"><span>Total</span><span>₹{totals.total}</span></div>
            </div>
            <button onClick={handlePlaceOrder} disabled={placing || items.length === 0} className="btn-primary mt-5 w-full">
              {placing ? 'Placing order…' : `Place Order · ₹${totals.total}`}
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog open={!!deleteId} title="Remove this address?" message="You can always add it again later." confirmLabel="Remove" danger onConfirm={confirmDeleteAddress} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
