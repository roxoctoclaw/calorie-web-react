/**
 * @description Tea restaurant component for selecting traditional Hong Kong-style dishes and drinks
 * @param {Object} props - Component props
 * @param {function} props.t - Translation function
 * @param {string} props.lang - Current language code
 * @param {boolean} props.darkMode - Whether dark mode is active
 * @param {Array} props.teaSelections - List of selected items
 * @param {function} props.setTeaSelections - Function to update selections
 * @returns {JSX.Element} Tea restaurant selection interface with dishes and drinks
 * @example
 * <TeaRestaurant t={t} lang="zh" darkMode={false} teaSelections={selections} setTeaSelections={setSelections} />
 */
import styled from 'styled-components';
import { teaDishes } from '../data/teaDishes';
import { teaDrinks } from '../data/teaDrinks';

/**
 * @description Main tea restaurant container
 */
const TeaContainer = styled.div`
  background-color: ${props => props.$dark ? '#1e293b' : 'white'};
  border-radius: 0.75rem;
  padding: 1.25rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

/**
 * @description Section title
 */
const SectionTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: ${props => props.$dark ? '#e2e8f0' : '#334155'};
`;

/**
 * @description Section description
 */
const SectionDesc = styled.p`
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
  margin-bottom: 1rem;
`;

/**
 * @description Subsection title
 */
const SubsectionTitle = styled.h3`
  font-weight: 600;
  color: #059669;
  margin-bottom: 0.75rem;
`;

/**
 * @description Items list container
 */
const ItemsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

/**
 * @description Individual menu item
 * @param {boolean} $selected - Whether this item is selected
 * @param {boolean} $dark - Whether dark mode is active
 */
const MenuItem = styled.div`
  background-color: ${props => props.$dark ? 'rgba(30, 41, 59, 0.5)' : '#f1f5f9'};
  border-radius: 0.5rem;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;

  ${props => props.$selected ? `
    border-color: #10b981;
    box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
  ` : ''}

  &:hover {
    background-color: ${props => props.$dark ? '#334155' : '#e2e8f0'};
  }
`;

/**
 * @description Item info section
 */
const ItemInfo = styled.div`
  flex: 1;
`;

/**
 * @description Item name
 * @param {boolean} $selected - Whether this item is selected
 * @param {boolean} $dark - Whether dark mode is active
 */
const ItemName = styled.div`
  font-weight: 600;
  font-size: 1.125rem;
  color: ${props => props.$selected ? '#10b981' : (props.$dark ? '#e2e8f0' : '#334155')};
`;

/**
 * @description Item description
 */
const ItemDesc = styled.div`
  font-size: 0.875rem;
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
`;

/**
 * @description Calorie badge
 * @param {string} $color - Badge color ('orange' or 'pink')
 */
const CalorieBadge = styled.div`
  background-color: ${props => props.$color === 'orange' ? '#f97316' : '#ec4899'};
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-weight: 600;
`;

/**
 * @description Selection summary section
 */
const SummarySection = styled.div`
  margin-top: 1.5rem;
  background: linear-gradient(to right, #10b981, #059669);
  color: white;
  border-radius: 0.5rem;
  padding: 1rem;
`;

/**
 * @description Summary header
 */
const SummaryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
`;

/**
 * @description Summary title
 */
const SummaryTitle = styled.span`
  font-weight: 600;
`;

/**
 * @description Summary total
 */
const SummaryTotal = styled.span`
  font-size: 1.25rem;
  font-weight: 700;
`;

/**
 * @description Selected items list
 */
const SelectedList = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 0.75rem;
`;

/**
 * @description Empty selection message
 */
const EmptyMessage = styled.p`
  color: rgba(255, 255, 255, 0.7);
  text-align: center;
  padding: 1rem 0;
`;

/**
 * @description Individual selected item row
 */
const SelectedItemRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid ${props => props.$dark ? '#334155' : 'rgba(255, 255, 255, 0.2)'};

  &:last-child {
    border-bottom: none;
  }
`;

/**
 * @description Selected item info
 */
const SelectedItemInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

/**
 * @description Item type label
 */
const ItemTypeLabel = styled.span`
  font-size: 0.875rem;
  color: ${props => props.$dark ? '#94a3b8' : 'rgba(255, 255, 255, 0.7)'};
`;

/**
 * @description Selected item name
 */
const SelectedItemName = styled.span`
  font-weight: 500;
  color: white;
`;

/**
 * @description Selected item actions
 */
const SelectedItemActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

/**
 * @description Selected item calories
 */
const SelectedItemCalories = styled.span`
  font-weight: 600;
  color: white;
`;

/**
 * @description Remove button
 */
const RemoveButton = styled.button`
  color: #ef4444;
  font-size: 1.25rem;
  font-weight: bold;
  background: none;
  border: none;
  cursor: pointer;

  &:hover {
    color: #dc2626;
  }
`;

/**
 * @description Tea restaurant component
 * @param {Object} props - Component props
 * @returns {JSX.Element} Rendered tea restaurant selection
 */
function TeaRestaurant({ t, lang, darkMode, teaSelections, setTeaSelections }) {
  /**
   * @description Toggle item selection
   * @param {string} type - Item type ('dish' or 'drink')
   * @param {number} idx - Index in respective array
   */
  const toggleItem = (type, idx) => {
    const item = type === 'dish' ? teaDishes[idx] : teaDrinks[idx];
    const existingIdx = teaSelections.findIndex(s => s.name === item.name && s.type === type);
    
    if (existingIdx >= 0) {
      setTeaSelections(prev => prev.filter((_, i) => i !== existingIdx));
    } else {
      setTeaSelections(prev => [...prev, { ...item, type }]);
    }
  };

  /**
   * @description Remove item from selections
   * @param {number} idx - Index to remove
   */
  const removeItem = (idx) => {
    setTeaSelections(prev => prev.filter((_, i) => i !== idx));
  };

  /**
   * @description Calculate total calories
   */
  const total = teaSelections.reduce((sum, item) => sum + item.calories, 0);

  /**
   * @description Check if item is selected
   * @param {string} type - Item type
   * @param {number} idx - Index
   * @returns {boolean} Whether item is selected
   */
  const isSelected = (type, idx) => {
    const item = type === 'dish' ? teaDishes[idx] : teaDrinks[idx];
    return teaSelections.some(s => s.name === item.name && s.type === type);
  };

  return (
    <TeaContainer $dark={darkMode} id="tearestaurant">
      <SectionTitle $dark={darkMode}>{t('title')}</SectionTitle>
      <SectionDesc $dark={darkMode}>{t('desc')}</SectionDesc>
      
      <SubsectionTitle>{t('dishes')}</SubsectionTitle>
      <ItemsList>
        {teaDishes.map((dish, idx) => (
          <MenuItem 
            key={idx}
            $selected={isSelected('dish', idx)}
            $dark={darkMode}
            onClick={() => toggleItem('dish', idx)}
          >
            <ItemInfo>
              <ItemName $selected={isSelected('dish', idx)} $dark={darkMode}>
                {lang === 'zh' ? dish.name : dish.nameEn}
              </ItemName>
              <ItemDesc $dark={darkMode}>
                {lang === 'zh' ? dish.desc : (dish.descEn || dish.desc)}
              </ItemDesc>
            </ItemInfo>
            <CalorieBadge $color="orange">
              {dish.calories} cal
            </CalorieBadge>
          </MenuItem>
        ))}
      </ItemsList>
      
      <SubsectionTitle>{t('drinks')}</SubsectionTitle>
      <ItemsList>
        {teaDrinks.map((drink, idx) => (
          <MenuItem 
            key={idx}
            $selected={isSelected('drink', idx)}
            $dark={darkMode}
            onClick={() => toggleItem('drink', idx)}
          >
            <ItemInfo>
              <ItemName $selected={isSelected('drink', idx)} $dark={darkMode}>
                {lang === 'zh' ? drink.name : drink.nameEn}
              </ItemName>
              <ItemDesc $dark={darkMode}>
                {lang === 'zh' ? drink.desc : (drink.descEn || drink.desc)}
              </ItemDesc>
            </ItemInfo>
            <CalorieBadge $color="pink">
              {drink.calories} cal
            </CalorieBadge>
          </MenuItem>
        ))}
      </ItemsList>
      
      <SummarySection id="teaSelectedList">
        <SummaryHeader>
          <SummaryTitle>{t('selected')}</SummaryTitle>
          <SummaryTotal>{total} cal</SummaryTotal>
        </SummaryHeader>
        <SelectedList $dark={darkMode}>
          {teaSelections.length === 0 ? (
            <EmptyMessage>
              {lang === 'zh' ? '未選擇任何項目' : 'No items selected'}
            </EmptyMessage>
          ) : (
            teaSelections.map((item, idx) => (
              <SelectedItemRow key={idx} $dark={darkMode}>
                <SelectedItemInfo>
                  <SelectedItemName>
                    {lang === 'zh' ? item.name : item.nameEn}
                  </SelectedItemName>
                  <ItemTypeLabel $dark={darkMode}>
                    ({item.type === 'dish' ? (lang === 'zh' ? '主食' : 'Dish') : (lang === 'zh' ? '飲品' : 'Drink')})
                  </ItemTypeLabel>
                </SelectedItemInfo>
                <SelectedItemActions>
                  <SelectedItemCalories>{item.calories} cal</SelectedItemCalories>
                  <RemoveButton 
                    onClick={(e) => { e.stopPropagation(); removeItem(idx); }}
                  >
                    ×
                  </RemoveButton>
                </SelectedItemActions>
              </SelectedItemRow>
            ))
          )}
        </SelectedList>
      </SummarySection>
    </TeaContainer>
  );
}

export default TeaRestaurant;
