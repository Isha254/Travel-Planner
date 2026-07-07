import { useState, useEffect } from 'react';

/**
 * Sync state with localStorage.
 * Full integration in Module 8.
 */
export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Silently fail if storage is unavailable
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
