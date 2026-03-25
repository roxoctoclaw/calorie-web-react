/**
 * @fileoverview Tab navigation component
 * @description Horizontal tab bar for switching between main application pages (Home, Profile, Search, Calculator, Generator, Tea Restaurant)
 * @author Calorie Helper Team
 * @since 2024
 */

import styled from 'styled-components';

/**
 * @description Container for tab buttons with wrapping
 */
const TabContainer = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  flex-wrap: wrap;
`;

/**
 * @description Individual tab button
 */
const TabButton = styled.button`
  padding: 0.75rem 1.25rem;
  border-radius: ${props => props.theme.radius.lg};
  font-weight: 600;
  border: 2px solid;
  transition: all 0.2s;
  cursor: pointer;
  
  background-color: ${props => props.$active 
    ? props.theme.colors.primary 
    : props.theme.colors.white};
  color: ${props => props.$active 
    ? props.theme.colors.white 
    : props.theme.colors.slate800};
  border-color: ${props => props.$active 
    ? props.theme.colors.primary 
    : props.theme.colors.slate200};
  
  &:hover {
    border-color: ${props => props.theme.colors.primary};
  }

  ${props => props.$dark && `
    background-color: ${props.$active 
      ? props.theme.colors.primary 
      : props.theme.colors.slate800};
    color: ${props.$active 
      ? props.theme.colors.white 
      : props.theme.colors.slate200};
    border-color: ${props.$active 
      ? props.theme.colors.primary 
      : props.theme.colors.slate700};
  `}
`;

/**
 * @description Tab navigation component with clickable tabs
 * @param {Object} props - Component props
 * @param {string} props.activeTab - Currently active tab identifier
 * @param {function(string): void} props.setActiveTab - Callback to change active tab
 * @param {function(string): string} props.t - Translator function for tab labels
 * @returns {JSX.Element} Horizontal scrollable tab bar with 6 navigation tabs
 * @example
 * <TabNav
 *   activeTab="home"
 *   setActiveTab={(tab) => setActiveTab(tab)}
 *   t={(key) => i18n.zh.tab[key]}
 * />
 */
function TabNav({ activeTab, setActiveTab, t }) {
  /**
   * Tab configuration with id and translated label
   * @type {Array<{id: string, label: string}>}
   */
  const tabs = [
    { id: 'home', label: t('tab.home') },
    { id: 'profile', label: t('tab.profile') },
    { id: 'search', label: t('tab.search') },
    { id: 'calculator', label: t('tab.calculator') },
    { id: 'generator', label: t('tab.generator') },
    { id: 'tearestaurant', label: t('tab.tearestaurant') },
  ];

  return (
    <TabContainer>
      {tabs.map(tab => (
        <TabButton
          key={tab.id}
          $active={activeTab === tab.id}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.label}
        </TabButton>
      ))}
    </TabContainer>
  );
}

export default TabNav;
