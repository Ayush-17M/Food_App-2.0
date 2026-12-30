import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import {
  createAddress as createAddressRequest,
  deleteUserAddress,
  getUserAddresses,
} from '../utils/api.js';

function mapAddress(address) {
  return {
    ...address,
    id: String(address.id),
    label: address.label || 'Address',
    line: address.fullAddress || '',
  };
}

export function useAddresses() {
  const { user } = useAuth();
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;

    if (user?.id == null) {
      setAddresses([]);
      setLoadError('');
      setLoading(false);
      return () => {
        active = false;
      };
    }

    setAddresses([]);
    setLoading(true);
    setLoadError('');
    getUserAddresses(user.id)
      .then((result) => {
        if (!Array.isArray(result)) {
          throw new Error('The backend returned an invalid address list.');
        }
        if (active) {
          const loadedAddresses = result.map(mapAddress);
          setAddresses((previous) => {
            const loadedIds = new Set(loadedAddresses.map((address) => address.id));
            return [
              ...loadedAddresses,
              ...previous.filter((address) => !loadedIds.has(address.id)),
            ];
          });
        }
      })
      .catch((error) => {
        if (active) setLoadError(error instanceof Error ? error.message : 'Could not load addresses.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user?.id]);

  const addAddress = async (payload) => {
    if (user?.id == null) throw new Error('Log in to save a delivery address.');

    const savedAddress = await createAddressRequest({
      userId: user.id,
      label: payload.label,
      fullAddress: payload.line,
      city: payload.city || null,
      pincode: payload.pincode || null,
      latitude: payload.latitude ?? null,
      longitude: payload.longitude ?? null,
      isDefault: payload.isDefault ?? false,
    });

    if (savedAddress?.id == null) {
      throw new Error('The backend did not return the saved address.');
    }

    const address = mapAddress(savedAddress);
    setAddresses((previous) => [address, ...previous]);
    setLoadError('');
    return address;
  };

  const deleteAddress = async (id) => {
    if (user?.id == null) throw new Error('Log in to remove a delivery address.');
    await deleteUserAddress(user.id, id);
    const remaining = addresses.filter((address) => address.id !== String(id));
    setAddresses(remaining);
    return remaining;
  };

  return { addresses, loading, loadError, addAddress, deleteAddress };
}
