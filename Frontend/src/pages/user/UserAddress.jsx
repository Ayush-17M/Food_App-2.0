import { lazy, Suspense, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FiTrash2 } from 'react-icons/fi';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';
import { useDeliveryAddress } from '../../context/DeliveryAddressContext.jsx';
import { useAddresses } from '../../hooks/useAddresses.js';

const AddressMapPicker = lazy(() => import('../../components/map/AddressMapPicker.jsx'));

export default function UserAddress() {
  const { addresses, loading, loadError, addAddress, deleteAddress } = useAddresses();
  const { selectedAddressId, selectDeliveryAddress } = useDeliveryAddress();
  const [newAddress, setNewAddress] = useState({ label: '', line: '' });
  const [deleteAddressId, setDeleteAddressId] = useState(null);
  const [saving, setSaving] = useState(false);
  const selectedAddress = addresses.find((address) => address.id === selectedAddressId);

  useEffect(() => {
    if (loading || loadError) return;
    if (addresses.some((address) => address.id === selectedAddressId)) return;
    selectDeliveryAddress(addresses[0]?.id ?? null, addresses[0]?.label ?? null);
  }, [addresses, loadError, loading, selectedAddressId]);

  const saveAddress = async () => {
    if (!newAddress.label.trim() || !newAddress.line.trim()) {
      return toast.error('Enter an address label and full address');
    }

    setSaving(true);
    try {
      const savedAddress = await addAddress(newAddress);
      selectDeliveryAddress(savedAddress.id, savedAddress.label);
      setNewAddress({ label: '', line: '' });
      toast.success('Address saved');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not save address');
    } finally {
      setSaving(false);
    }
  };

  const removeAddress = async () => {
    try {
      const remainingAddresses = await deleteAddress(deleteAddressId);
      if (selectedAddressId === deleteAddressId) {
        selectDeliveryAddress(remainingAddresses[0]?.id ?? null, remainingAddresses[0]?.label ?? null);
      }
      setDeleteAddressId(null);
      toast.success('Address removed');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not remove address');
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 font-display text-2xl font-bold">User Address</h1>

      <div className="card space-y-5 p-6">
        {loading && <p className="text-sm text-char/50">Loading saved addresses…</p>}
        {loadError && <p className="text-sm text-chili" role="alert">{loadError}</p>}

        <div>
          <label className="label" htmlFor="saved-address">Choose a saved delivery address</label>
          <select
            id="saved-address"
            className="input"
            disabled={loading || addresses.length === 0}
            value={selectedAddress ? selectedAddressId : ''}
            onChange={(event) => {
              const address = addresses.find((item) => item.id === event.target.value);
              selectDeliveryAddress(address?.id ?? null, address?.label ?? null);
            }}
          >
            <option value="" disabled>
              {addresses.length === 0 ? 'No saved addresses yet' : 'Choose an address'}
            </option>
            {addresses.map((address) => (
              <option key={address.id} value={address.id}>
                {address.label}{address.city ? ` · ${address.city}` : ''}
              </option>
            ))}
          </select>
        </div>

        {selectedAddress && (
          <div className="flex items-start justify-between rounded-2xl border border-char/10 p-4">
            <div>
              <p className="text-sm font-semibold">{selectedAddress.label}</p>
              <p className="mt-1 text-sm text-char/60">{selectedAddress.line}</p>
            </div>
            <button
              type="button"
              onClick={() => setDeleteAddressId(selectedAddress.id)}
              className="text-char/30 hover:text-chili"
              aria-label="Remove selected address"
            >
              <FiTrash2 size={14} />
            </button>
          </div>
        )}

        <div className="space-y-3 rounded-2xl bg-char/[0.03] p-4">
          <p className="text-sm font-bold">Add a delivery address</p>
          <select
            className="input"
            value={newAddress.label}
            onChange={(event) => setNewAddress((current) => ({ ...current, label: event.target.value }))}
            aria-label="Address type"
          >
            <option value="" disabled>Choose an address type</option>
            <option value="Home">Home</option>
            <option value="Work">Work</option>
            <option value="Office">Office</option>
            <option value="Other">Other</option>
          </select>
          <Suspense fallback={<div className="flex h-[280px] items-center justify-center rounded-2xl bg-char/[0.03] text-sm text-char/50">Loading map…</div>}>
            <AddressMapPicker
              location={newAddress}
              onLocationSelect={(location) => setNewAddress((current) => ({ ...current, ...location }))}
              onAddressSuggestion={(suggestion) => setNewAddress((current) => ({ ...current, ...suggestion }))}
            />
          </Suspense>
          <input
            className="input"
            maxLength={100}
            placeholder="Full address"
            value={newAddress.line}
            onChange={(event) => setNewAddress((current) => ({ ...current, line: event.target.value }))}
          />
          <button type="button" onClick={saveAddress} disabled={saving} className="btn-primary !py-2.5 text-sm">
            {saving ? 'Saving…' : 'Save address'}
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={!!deleteAddressId}
        title="Remove this address?"
        confirmLabel="Remove"
        danger
        onConfirm={removeAddress}
        onCancel={() => setDeleteAddressId(null)}
      />
    </div>
  );
}
