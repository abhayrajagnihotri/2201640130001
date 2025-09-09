import { useState, useEffect } from 'react';
import { loadData, saveData } from '../utils/storageManager.js';

/**
 * Custom hook to manage localStorage for urlShortenerData.
 * Provides state and functions to get and set the data.
 * Initializes with an empty object if no data exists.
 * Uses useState and useEffect for synchronization.
 * Integrates with storageManager for persistence.
 *
 * @returns {Array} [data, setData] - The current data and a setter function.
 */
function useLocalStorage() {
  const [data, setDataState] = useState(() => loadData());

  const setData = (newData) => {
    setDataState(newData);
    saveData(newData);
  };

  useEffect(() => {
    // Optional: Listen for storage events to sync across tabs
    const handleStorageChange = (e) => {
      if (e.key === 'urlShortenerData') {
        setDataState(loadData());
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return [data, setData];
}

export default useLocalStorage;