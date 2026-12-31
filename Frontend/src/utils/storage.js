// Remove data left behind by the earlier mock frontend implementation.
const PREFIX = 'forkline_';

export function removeFromStorage(key) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    /* no-op */
  }
}

export function getFromStorage(key) {
  try {
    const value = localStorage.getItem(PREFIX + key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export function setToStorage(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* no-op */
  }
}
