/**
 * @description Main application component managing global state including language, dark mode, active tab, and user statistics
 * @param {void} No props - uses internal state only
 * @returns {JSX.Element} The main application layout with header, navigation, and content area
 * @example
 * // App renders with default zh language and light mode
 * <App />
 */
import { useEffect } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { zh } from './locales/zh';
import { en } from './locales/en';
import { createTranslator } from './utils/createTranslator';
import Header from './components/Header';
import TabNav from './components/TabNav';
import Home from './components/Home';
import Profile from './components/Profile';
import FoodSearch from './components/FoodSearch';
import Calculator from './components/Calculator';
import MealGenerator from './components/MealGenerator';
import TeaRestaurant from './components/TeaRestaurant';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';

const i18n = { zh, en };

/**
 * @description Global styles for the application
 */
const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  
  html {
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', sans-serif;
  }
  
  body {
    min-height: 100vh;
  }
  
  #root {
    min-height: 100vh;
  }
`;

/**
 * @description Main application container
 * @param {boolean} $dark - Whether dark mode is active
 */
const AppContainer = styled.div`
  background-color: ${props => props.$dark ? '#0f172a' : '#f8fafc'};
  color: ${props => props.$dark ? '#e2e8f0' : '#334155'};
  transition: background-color 0.2s, color 0.2s;
  min-height: 100vh;
`;

/**
 * @description Inner content wrapper with max width and padding
 */
const ContentWrapper = styled.div`
  max-width: 64rem;
  margin: 0 auto;
  padding: 1.5rem 1rem;
`;

/**
 * @description App component
 * @returns {JSX.Element} Main app component
 */
function App() {
  const [lang, setLang] = useLocalStorage('lang', 'zh');
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
  const [activeTab, setActiveTab] = useLocalStorage('activeTab', 'home');
  const [userStats, setUserStats] = useLocalStorage('userStats', { bmr: 0, tdee: 0, target: 0, bmi: 0, goal: 'maintain' });
  const [mealFoods, setMealFoods] = useLocalStorage('mealFoods', []);
  const [teaSelections, setTeaSelections] = useLocalStorage('teaSelections', []);

  /**
   * @description Update dark class on document when darkMode changes
   */
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  /**
   * @description Translation function
   */
  const t = createTranslator(i18n, lang);

  /**
   * @description Toggle language between Chinese and English
   */
  const toggleLang = () => {
    setLang(prev => prev === 'zh' ? 'en' : 'zh');
  };

  /**
   * @description Toggle dark mode on/off
   */
  const toggleDark = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <>
      <GlobalStyle />
      <AppContainer $dark={darkMode}>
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
            darkMode={darkMode}
          />
          {activeTab === 'home' && <Home t={t} darkMode={darkMode} />}
          {activeTab === 'profile' && <Profile t={t} userStats={userStats} setUserStats={setUserStats} lang={lang} darkMode={darkMode} />}
          {activeTab === 'search' && <FoodSearch t={t} lang={lang} darkMode={darkMode} />}
          {activeTab === 'calculator' && <Calculator t={t} lang={lang} darkMode={darkMode} mealFoods={mealFoods} setMealFoods={setMealFoods} />}
          {activeTab === 'generator' && <MealGenerator t={t} lang={lang} userStats={userStats} darkMode={darkMode} />}
          {activeTab === 'tearestaurant' && <TeaRestaurant t={t} lang={lang} darkMode={darkMode} teaSelections={teaSelections} setTeaSelections={setTeaSelections} />}
        </ContentWrapper>
      </AppContainer>
    </>
  );
}

export default App;
