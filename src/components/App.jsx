/**
 * @fileoverview Main application entry point with global state management
 * @description Root component that manages language preference, dark mode, active tab navigation, and user statistics (BMR/TDEE). Renders appropriate page component based on activeTab state.
 * @author Calorie Helper Team
 * @since 2024
 */

import { useState, useEffect } from 'react';
import styled, { ThemeProvider, createGlobalStyle } from 'styled-components';
import { zh } from '../locales/zh';
import { en } from '../locales/en';
import { createTranslator } from '../utils/createTranslator';
import Header from './Header';
import TabNav from './TabNav';
import Home from './Home';
import Profile from './Profile';
import FoodSearch from './FoodSearch';
import Calculator from './Calculator';
import MealGenerator from './MealGenerator';
import TeaRestaurant from './TeaRestaurant';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { theme } from '../styles/theme';
import './App.css';

/**
 * Combined i18n object for both languages
 * @type {Object.<string, Object>}
 */
const i18n = { zh, en };

/**
 * @description Global styles for dark/light mode transitions
 */
const GlobalStyle = createGlobalStyle`
  body {
    background-color: ${props => props.$dark ? theme.colors.slate900 : theme.colors.slate50};
    color: ${props => props.$dark ? theme.colors.slate200 : theme.colors.slate800};
    transition: background-color 0.2s, color 0.2s;
    min-height: 100vh;
  }
`;

/**
 * @description Main application wrapper
 */
const AppWrapper = styled.div`
  min-height: 100vh;
`;

/**
 * @description Content container with max-width
 */
const ContentWrapper = styled.div`
  max-width: 1024px;
  margin: 0 auto;
  padding: 1.5rem 1rem;
`;

/**
 * @description Root application component that orchestrates the entire app
 * @returns {JSX.Element} The complete application layout with header, navigation tabs, and active page content
 * @example
 * // App renders with zh language, light mode, and home tab active by default
 * // User stats are loaded from localStorage or initialized to defaults
 * <App />
 */
function App() {
  const [lang, setLang] = useLocalStorage('lang', 'zh');
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
  const [activeTab, setActiveTab] = useState('home');
  const [userStats, setUserStats] = useLocalStorage('userStats', { bmr: 0, tdee: 0, target: 0, bmi: 0, goal: 'maintain' });

  /**
   * @description Effect to toggle dark class on document root when darkMode changes
   */
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  /**
   * @description Translation function factory bound to current language
   * @type {function(string): string}
   */
  const t = createTranslator(i18n, lang);

  /**
   * @description Toggles language between Chinese and English
   */
  const toggleLang = () => {
    setLang(prev => prev === 'zh' ? 'en' : 'zh');
  };

  /**
   * @description Toggles dark mode between on and off states
   */
  const toggleDark = () => {
    setDarkMode(prev => !prev);
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <Home t={t} />;
      case 'profile':
        return <Profile t={t} userStats={userStats} setUserStats={setUserStats} lang={lang} />;
      case 'search':
        return <FoodSearch t={t} lang={lang} />;
      case 'calculator':
        return <Calculator t={t} lang={lang} />;
      case 'generator':
        return <MealGenerator t={t} lang={lang} userStats={userStats} />;
      case 'tearestaurant':
        return <TeaRestaurant t={t} lang={lang} />;
      default:
        return <Home t={t} />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle $dark={darkMode} />
      <AppWrapper>
        <ContentWrapper>
          <Header 
            t={t} 
            lang={lang} 
            toggleLang={toggleLang} 
            toggleDark={toggleDark} 
            darkMode={darkMode} 
          />
          <TabNav 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            t={t} 
          />
          {renderPage()}
        </ContentWrapper>
      </AppWrapper>
    </ThemeProvider>
  );
}

export default App;
