import { useEffect, useRef, useState } from 'react';
import { divIcon } from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import { FiCrosshair } from 'react-icons/fi';
import 'leaflet/dist/leaflet.css';

const defaultCenter = [0, 0];
const deliveryPin = divIcon({
  className: 'address-map-marker',
  html: '<span class="address-map-marker__pin"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span>',
  iconSize: [36, 44],
  iconAnchor: [18, 42],
  popupAnchor: [0, -40],
});

function MapClickHandler({ onSelect }) {
  useMapEvents({
    click(event) {
      onSelect([event.latlng.lat, event.latlng.lng]);
    },
  });

  return null;
}

function MapCenter({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) map.flyTo(position, Math.max(map.getZoom(), 15));
  }, [map, position]);

  return null;
}

function MapResize() {
  const map = useMap();

  useEffect(() => {
    const frame = requestAnimationFrame(() => map.invalidateSize());
    return () => cancelAnimationFrame(frame);
  }, [map]);

  return null;
}

function getCoordinates(location) {
  if (
    location?.latitude === undefined ||
    location?.latitude === null ||
    location?.longitude === undefined ||
    location?.longitude === null
  ) {
    return null;
  }

  const latitude = Number(location.latitude);
  const longitude = Number(location.longitude);
  return Number.isFinite(latitude) && Number.isFinite(longitude) ? [latitude, longitude] : null;
}

export default function AddressMapPicker({ location, onLocationSelect, onAddressSuggestion }) {
  const [position, setPosition] = useState(() => getCoordinates(location));
  const [lookupStatus, setLookupStatus] = useState('');
  const [suggestedAddress, setSuggestedAddress] = useState(null);
  const [locationError, setLocationError] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [locationAccuracy, setLocationAccuracy] = useState(null);
  const manualSelection = useRef(false);

  useEffect(() => {
    const coordinates = getCoordinates(location);
    setPosition((current) => {
      if (!coordinates) return current ? null : current;
      if (current?.[0] === coordinates[0] && current?.[1] === coordinates[1]) return current;
      return coordinates;
    });
  }, [location?.latitude, location?.longitude]);

  useEffect(() => {
    if (position) return undefined;
    if (!navigator.geolocation) {
      setLocationError(getGeolocationUnavailableMessage());
      return undefined;
    }

    let active = true;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (active && !manualSelection.current) {
          selectPosition([coords.latitude, coords.longitude], {
            manual: false,
            accuracy: coords.accuracy,
          });
        }
        if (active) setIsLocating(false);
      },
      (error) => {
        if (!active) return;
        setLocationError(getLocationErrorMessage(error));
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 30000, maximumAge: 0 },
    );

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!position) {
      setLookupStatus('');
      setSuggestedAddress(null);
      return undefined;
    }

    const controller = new AbortController();
    setLookupStatus('Looking up this location…');
    setSuggestedAddress(null);

    const lookupTimer = setTimeout(() => {
      const query = new URLSearchParams({
        format: 'jsonv2',
        lat: String(position[0]),
        lon: String(position[1]),
        zoom: '18',
        addressdetails: '1',
        'accept-language': navigator.language || 'en',
      });
      // Use Nominatim API to reverse geocode the coordinates into an address
      fetch(
        `https://nominatim.openstreetmap.org/reverse?${query}`,
        { signal: controller.signal },
      )
        .then((response) => {
          if (!response.ok) throw new Error(`Address lookup failed (HTTP ${response.status}).`);
          return response.json();
        })
        .then((result) => {
          if (!result.display_name) throw new Error('No address was found for this location.');
          const address = result.address || {};
          setSuggestedAddress({
            line: result.display_name,
            city: address.city || address.town || address.village || address.municipality || '',
            pincode: address.postcode || '',
          });
          setLookupStatus('Location found. You can use the suggested address or edit it below.');
        })
        .catch((error) => {
          if (error.name === 'AbortError') return;
          setLookupStatus(`${error.message} You can enter the address manually.`);
        });
    }, 1000);

    return () => {
      clearTimeout(lookupTimer);
      controller.abort();
    };
  }, [position?.[0], position?.[1]]);

  const selectPosition = (coordinates, { manual = true, accuracy = null } = {}) => {
    if (manual) manualSelection.current = true;
    setPosition(coordinates);
    setLocationAccuracy(accuracy);
    setLocationError('');
    onLocationSelect({
      latitude: coordinates[0],
      longitude: coordinates[1],
      line: '',
      city: '',
      pincode: '',
    });
  };

  const locateMe = () => {
    if (!navigator.geolocation) {
      setLocationError(getGeolocationUnavailableMessage());
      return;
    }

    setLocationError('');
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        selectPosition([coords.latitude, coords.longitude], {
          manual: false,
          accuracy: coords.accuracy,
        });
        setIsLocating(false);
      },
      (error) => {
        setLocationError(getLocationErrorMessage(error));
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 30000, maximumAge: 0 },
    );
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-char/70">Choose a delivery location</p>
        <button type="button" onClick={locateMe} disabled={isLocating} className="btn-ghost !px-3 !py-2 text-xs">
          <FiCrosshair size={14} /> {isLocating ? 'Finding location…' : 'Use my location'}
        </button>
      </div>
      <div className="h-[280px] overflow-hidden rounded-2xl border border-char/10">
        <MapContainer
          center={position || defaultCenter}
          zoom={position ? 16 : 2}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
          // Use OpenStreetMap tiles for the map background
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />
          <MapClickHandler onSelect={selectPosition} />
          <MapResize />
          <MapCenter position={position} />
          {position && (
            <Marker position={position} icon={deliveryPin} title="Selected delivery location" alt="Selected delivery location">
              <Popup>Selected delivery location</Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
      <p className="text-xs text-char/50">
        {position
          ? `${position[0].toFixed(5)}, ${position[1].toFixed(5)}${locationAccuracy != null ? ` · Approx. accuracy ±${Math.round(locationAccuracy)} m` : ''} · Click the map to adjust the pin.`
          : isLocating
            ? 'Detecting your current location…'
            : 'Current location is not set. Click the map to place a pin or use your current location.'}
      </p>
      {lookupStatus && <p className="text-xs text-char/60" role="status">{lookupStatus}</p>}
      {suggestedAddress && (
        <div className="rounded-xl border border-basil/20 bg-basil-50 p-3">
          <p className="text-xs font-semibold text-basil">Address found</p>
          <p className="mt-1 text-xs text-char/70">{suggestedAddress.line}</p>
          <button
            type="button"
            onClick={() => onAddressSuggestion(suggestedAddress)}
            className="mt-2 text-xs font-semibold text-chili underline underline-offset-2"
          >
            Use this address
          </button>
        </div>
      )}
      {locationError && <p className="text-xs text-chili" role="alert">{locationError}</p>}
    </div>
  );
}

function getLocationErrorMessage(error) {
  if (error.code === error.PERMISSION_DENIED) {
    return 'Location permission was denied. Allow location access in your browser, then try again.';
  }
  if (error.code === error.TIMEOUT) {
    return 'Location request timed out. Check that device location is enabled, then try again.';
  }
  return 'Your device could not determine the current location. Check device location settings or place the pin on the map.';
}

function getGeolocationUnavailableMessage() {
  if (!window.isSecureContext) {
    return 'Browser location requires HTTPS or localhost. Open the app securely, or place the pin on the map.';
  }
  return 'This browser does not support location access. Select a point on the map instead.';
}
