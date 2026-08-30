import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiMinus, FiPlus, FiTrash2, FiBookmark, FiXCircle } from 'react-icons/fi';
import { useCart } from '../../context/CartContext.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';
import { useState } from 'react';

export default function Cart() {
  const { items, savedForLater, totals, updateQuantity, removeFromCart, saveForLater, moveToCart, clearCart } = useCart();
  const [confirmClear, setConfirmClear] = useState(false);
  const navigate = useNavigate();

  if (items.length === 0 && savedForLater.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        message="Looks like you haven't added anything yet. Let's fix that."
        action={
          <Link to="/user/restaurants" className="btn-primary mt-2">
            Browse restaurants
          </Link>
        }
      />
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Your Cart</h1>
        {items.length > 0 && (
          <button onClick={() => setConfirmClear(true)} className="flex items-center gap-1.5 text-sm font-semibold text-chili">
            <FiXCircle size={15} /> Clear cart
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {items.length === 0 ? (
            <div className="card p-6 text-sm text-char/50">No items in cart. Check saved items below.</div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="card flex gap-4 p-4">
                <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display font-semibold">{item.name}</p>
                      <p className="text-xs text-char/45">{item.restaurantName}</p>
                    </div>
                    <p className="font-display font-bold">₹{item.price * item.quantity}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 rounded-full border border-char/10 px-1.5 py-1">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="flex h-6 w-6 items-center justify-center rounded-full bg-char/5">
                        <FiMinus size={11} />
                      </button>
                      <span className="w-4 text-center text-sm font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="flex h-6 w-6 items-center justify-center rounded-full bg-char/5">
                        <FiPlus size={11} />
                      </button>
                    </div>
                    <div className="flex items-center gap-3 text-char/40">
                      <button onClick={() => saveForLater(item.id)} title="Save for later" className="hover:text-chili">
                        <FiBookmark size={15} />
                      </button>
                      <button onClick={() => removeFromCart(item.id)} title="Remove" className="hover:text-chili">
                        <FiTrash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}

          {savedForLater.length > 0 && (
            <div>
              <h3 className="mb-3 mt-6 text-sm font-bold text-char/60">Saved for later ({savedForLater.length})</h3>
              <div className="space-y-3">
                {savedForLater.map((item) => (
                  <div key={item.id} className="card flex items-center gap-4 p-3">
                    <img src={item.image} alt={item.name} className="h-14 w-14 rounded-xl object-cover" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-char/45">₹{item.price}</p>
                    </div>
                    <button onClick={() => moveToCart(item.id)} className="rounded-full bg-chili-50 px-3 py-1.5 text-xs font-bold text-chili">
                      Move to cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="h-fit space-y-4">
          <div className="card p-5">
            <p className="mb-4 text-sm font-bold">Bill details</p>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-char/60">
                <span>Subtotal</span>
                <span>₹{totals.subtotal}</span>
              </div>
              <div className="flex justify-between text-char/60">
                <span>Delivery fee</span>
                <span>{totals.deliveryFee === 0 ? 'FREE' : `₹${totals.deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-char/60">
                <span>Taxes</span>
                <span>₹{totals.tax}</span>
              </div>
              <div className="my-2 h-px bg-char/10" />
              <div className="flex justify-between font-display text-base font-bold">
                <span>Total</span>
                <span>₹{totals.total}</span>
              </div>
            </div>
            <button disabled={items.length === 0} onClick={() => navigate('/user/checkout')} className="btn-primary mt-5 w-full">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmClear}
        title="Clear your cart?"
        message="All items in your cart will be removed."
        confirmLabel="Clear cart"
        danger
        onConfirm={() => {
          clearCart();
          setConfirmClear(false);
          toast.success('Cart cleared');
        }}
        onCancel={() => setConfirmClear(false)}
      />
    </div>
  );
}
