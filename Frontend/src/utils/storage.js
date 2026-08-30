// Tiny wrapper around localStorage so every read/write is JSON-safe and
// falls back gracefully (private browsing, quota errors, corrupted JSON).
const PREFIX = 'forkline_';

export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable — fail silently, the app still works
    // in-memory for the rest of the session.
  }
}

export function removeFromStorage(key) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    /* no-op */
  }
}
