/**
 * @fileoverview Shared theme constants for styled-components
 * @description Centralized color palette, spacing, and breakpoint definitions
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Application theme with colors, spacing, and responsive breakpoints
 * @type {Object}
 */
export const theme = {
  colors: {
    primary: '#10b981',
    primaryDark: '#059669',
    white: '#ffffff',
    black: '#1a1a1a',
    slate50: '#f8fafc',
    slate100: '#f1f5f9',
    slate200: '#e2e8f0',
    slate300: '#cbd5e1',
    slate400: '#94a3b8',
    slate500: '#64748b',
    slate600: '#475569',
    slate700: '#334155',
    slate800: '#1e293b',
    slate900: '#0f172a',
    red500: '#ef4444',
    orange500: '#f97316',
    pink500: '#ec4899',
    blue100: '#dbeafe',
    blue300: '#93c5fd',
    blue700: '#1d4ed8',
    purple100: '#f3e8ff',
    purple300: '#d8b4fe',
    purple700: '#7c3aed',
    emerald50: '#ecfdf5',
    emerald100: '#d1fae5',
    emerald600: '#059669',
    emerald900: '#064e3b',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
  },
  radius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.5rem',
    '3xl': '2rem',
    full: '9999px',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
  },
};
