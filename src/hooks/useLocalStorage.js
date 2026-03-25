/**
 * @fileoverview Custom React hook for syncing state with localStorage
 * @description Provides a drop-in replacement for useState that automatically persists to and reads from localStorage, with error handling for malformed JSON or unavailable storage
 * @author Calorie Helper Team
 * @since 2024
 */

import { useState } from 'react';

/**
 * @description Custom hook for persistent state management via localStorage
 * @param {string} key - localStorage key for this value
 * @param {*} initialValue - Default value if key doesn't exist in localStorage
 * @returns {Array<*, function(*): void>} Tuple of [currentValue, setValueFunction]
 * @example
 * const [lang, setLang] = useLocalStorage('lang', 'zh');
 * // On first render, reads from localStorage or uses 'zh'
 * // On setLang('en'), updates state AND localStorage
 * 
 * @example
 * const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
 * setDarkMode(true); // Persists to localStorage
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  /**
   * @description Setter function that updates both React state and localStorage
   * @param {*|function(*): *} value - New value, or updater function receiving current value
   */
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}
