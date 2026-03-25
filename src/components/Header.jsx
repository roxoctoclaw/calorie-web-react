/**
 * @fileoverview Application header component
 * @description Top header bar displaying app title, subtitle, language toggle (EN/中文), and dark/light mode toggle
 * @author Calorie Helper Team
 * @since 2024
 */

import styled from 'styled-components';

/**
 * @description Header container with gradient background
 */
const HeaderContainer = styled.header`
  background: linear-gradient(to right, ${props => props.theme.colors.primary}, ${props => props.theme.colors.emerald600});
  color: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.radius['2xl']};
  padding: 2rem;
  margin-bottom: 1.5rem;
  position: relative;
`;

/**
 * @description Flex row for header content and controls
 */
const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

/**
 * @description Title text
 */
const Title = styled.h1`
  font-size: 1.875rem;
  font-weight: 700;
  margin: 0 0 0.5rem 0;
`;

/**
 * @description Subtitle text
 */
const Subtitle = styled.p`
  opacity: 0.9;
  font-size: 1.125rem;
  margin: 0;
`;

/**
 * @description Button group container
 */
const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
`;

/**
 * @description Language toggle button
 */
const LangButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  color: ${props => props.theme.colors.white};
  border: none;
  padding: 0.5rem 0.75rem;
  border-radius: ${props => props.theme.radius.lg};
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

/**
 * @description Dark mode toggle button
 */
const DarkButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  color: ${props => props.theme.colors.white};
  border: none;
  padding: 0.5rem;
  border-radius: ${props => props.theme.radius.lg};
  cursor: pointer;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

/**
 * @description Header component with branding and control buttons
 * @param {Object} props - Component props
 * @param {function(string): string} props.t - Translator function for i18n strings
 * @param {'zh'|'en'} props.lang - Current language code
 * @param {function(): void} props.toggleLang - Callback to toggle language
 * @param {function(): void} props.toggleDark - Callback to toggle dark mode
 * @param {boolean} props.darkMode - Current dark mode state
 * @returns {JSX.Element} Header with title, subtitle, language toggle, and dark mode toggle
 * @example
 * <Header
 *   t={(key) => i18n.zh[key]}
 *   lang="zh"
 *   toggleLang={() => setLang('en')}
 *   toggleDark={() => setDarkMode(true)}
 *   darkMode={false}
 * />
 */
function Header({ t, lang, toggleLang, toggleDark, darkMode }) {
  return (
    <HeaderContainer>
      <HeaderContent>
        <div>
          <Title>{t('title')}</Title>
          <Subtitle>{t('subtitle')}</Subtitle>
        </div>
        <ButtonGroup>
          <LangButton onClick={toggleLang}>
            {lang === 'zh' ? 'EN' : '中'}
          </LangButton>
          <DarkButton onClick={toggleDark}>
            {darkMode ? '☀️' : '🌙'}
          </DarkButton>
        </ButtonGroup>
      </HeaderContent>
    </HeaderContainer>
  );
}

export default Header;
