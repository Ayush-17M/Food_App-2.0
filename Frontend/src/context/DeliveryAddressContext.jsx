import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext.jsx';

const DeliveryAddressContext = createContext(null);

function storageKey(userId) {
  return `forkline_selected_delivery_address_${userId}`;
}

export function DeliveryAddressProvider({ children }) {
  const { user } = useAuth();
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [selectedAddressLabel, setSelectedAddressLabel] = useState(null);

  useEffect(() => {
    if (user?.id == null) {
      setSelectedAddressId(null);
      setSelectedAddressLabel(null);
      return;
    }

    try {
      setSelectedAddressId(localStorage.getItem(storageKey(user.id)));
      setSelectedAddressLabel(null);
    } catch {
      setSelectedAddressId(null);
      setSelectedAddressLabel(null);
    }
  }, [user?.id]);

  const selectDeliveryAddress = (addressId, addressLabel = null) => {
    const nextId = addressId == null ? null : String(addressId);
    setSelectedAddressId(nextId);
    setSelectedAddressLabel(nextId ? addressLabel : null);
    if (user?.id == null) return;

    try {
      if (nextId) localStorage.setItem(storageKey(user.id), nextId);
      else localStorage.removeItem(storageKey(user.id));
    } catch {
      // Keep the selection in app state if browser storage is unavailable.
    }
  };

  return (
    <DeliveryAddressContext.Provider value={{ selectedAddressId, selectedAddressLabel, selectDeliveryAddress }}>
      {children}
    </DeliveryAddressContext.Provider>
  );
}

export function useDeliveryAddress() {
  const context = useContext(DeliveryAddressContext);
  if (!context) throw new Error('useDeliveryAddress must be used within DeliveryAddressProvider');
  return context;
}
