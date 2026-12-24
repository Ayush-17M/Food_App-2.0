// Remove data left behind by the earlier mock frontend implementation.
const PREFIX = 'forkline_';

export function removeFromStorage(key) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    /* no-op */
  }
}
