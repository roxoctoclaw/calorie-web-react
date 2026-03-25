/**
 * @description Calculator component for building custom meals with food selection, cooking methods, and sauces
 * @param {Object} props - Component props
 * @param {function} props.t - Translation function
 * @param {string} props.lang - Current language code
 * @param {boolean} props.darkMode - Whether dark mode is active
 * @param {Array} props.mealFoods - List of meal items
 * @param {function} props.setMealFoods - Function to update meal foods
 * @returns {JSX.Element} Meal calculator with food selection and running totals
 * @example
 * <Calculator t={t} lang="zh" darkMode={false} mealFoods={mealFoods} setMealFoods={setMealFoods} />
 */
import { useState } from 'react';
import styled from 'styled-components';
import { foodDatabase } from '../data/foodDatabase';
import { cookingMethods } from '../data/cookingMethods';
import { sauces } from '../data/sauces';
import { calcPrice } from '../utils/calcPrice';

/**
 * @description Main calculator container
 */
const CalculatorContainer = styled.div`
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
 * @description Form group wrapper
 */
const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

/**
 * @description Label text
 */
const Label = styled.label`
  display: block;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: ${props => props.$dark ? '#e2e8f0' : '#334155'};
`;

/**
 * @description Select dropdown
 */
const Select = styled.select`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid ${props => props.$dark ? '#334155' : '#e2e8f0'};
  border-radius: 0.5rem;
  background-color: ${props => props.$dark ? '#1e293b' : 'white'};
  transition: border-color 0.2s;
  color: ${props => props.$dark ? '#e2e8f0' : '#334155'};

  &:focus {
    border-color: #10b981;
    outline: none;
  }
`;

/**
 * @description Number input
 */
const NumberInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid ${props => props.$dark ? '#334155' : '#e2e8f0'};
  border-radius: 0.5rem;
  background-color: ${props => props.$dark ? '#1e293b' : 'white'};
  transition: border-color 0.2s;
  color: ${props => props.$dark ? '#e2e8f0' : '#334155'};

  &:focus {
    border-color: #10b981;
    outline: none;
  }
`;

/**
 * @description Grid for cooking methods/sauces
 * @param {string} $cols - CSS grid template columns
 */
const OptionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;

  @media (min-width: 768px) {
    grid-template-columns: ${props => props.$cols || 'repeat(4, 1fr)'};
  }
`;

/**
 * @description Individual cooking/sauce option
 * @param {boolean} $selected - Whether this option is selected
 * @param {boolean} $dark - Whether dark mode is active
 */
const OptionItem = styled.div`
  border: 2px solid ${props => props.$selected ? '#10b981' : (props.$dark ? '#334155' : '#e2e8f0')};
  border-radius: 0.5rem;
  padding: 0.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  background-color: ${props => props.$selected ? 'rgba(16, 185, 129, 0.1)' : 'transparent'};

  &:hover {
    border-color: #10b981;
  }
`;

/**
 * @description Option label
 */
const OptionLabel = styled.div`
  font-size: 0.875rem;
  color: ${props => props.$dark ? '#e2e8f0' : '#334155'};
`;

/**
 * @description Option calorie change
 */
const OptionCalories = styled.div`
  font-size: 0.75rem;
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
`;

/**
 * @description Primary button
 */
const PrimaryButton = styled.button`
  background-color: #10b981;
  color: white;
  font-weight: 600;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  width: 100%;
  transition: background-color 0.2s;
  border: none;
  cursor: pointer;
  margin-bottom: 1rem;

  &:hover {
    background-color: #059669;
  }
`;

/**
 * @description Results box with emerald background
 */
const ResultsBox = styled.div`
  background-color: ${props => props.$dark ? 'rgba(6, 78, 59, 0.2)' : '#ecfdf5'};
  border: 2px solid #10b981;
  border-radius: 0.5rem;
  padding: 1rem;
  margin-top: 1rem;
`;

/**
 * @description Results title
 */
const ResultsTitle = styled.h4`
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: ${props => props.$dark ? '#e2e8f0' : '#334155'};
`;

/**
 * @description Empty state message
 */
const EmptyMessage = styled.p`
  color: ${props => props.$dark ? '#64748b' : '#94a3b8'};
`;

/**
 * @description Individual meal item row
 */
const MealItemRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid ${props => props.$dark ? '#334155' : '#e2e8f0'};

  &:last-child {
    border-bottom: none;
  }
`;

/**
 * @description Meal item details
 */
const MealItemInfo = styled.div`
  strong {
    color: ${props => props.$dark ? '#e2e8f0' : '#334155'};
  }
`;

/**
 * @description Cooking method label
 */
const CookingLabel = styled.div`
  font-size: 0.875rem;
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
`;

/**
 * @description Sauces label
 */
const SaucesLabel = styled.div`
  font-size: 0.75rem;
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
`;

/**
 * @description Meal item totals
 */
const MealItemTotals = styled.div`
  text-align: right;
`;

/**
 * @description Item calorie
 */
const ItemCalories = styled.div`
  font-weight: 600;
  color: ${props => props.$dark ? '#e2e8f0' : '#334155'};
`;

/**
 * @description Item price
 */
const ItemPrice = styled.div`
  font-size: 0.875rem;
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
`;

/**
 * @description Remove button
 */
const RemoveButton = styled.button`
  color: #ef4444;
  font-size: 1.125rem;
  font-weight: bold;
  background: none;
  border: none;
  cursor: pointer;
`;

/**
 * @description Total summary bar
 */
const TotalBar = styled.div`
  background: linear-gradient(to right, #10b981, #059669);
  color: white;
  border-radius: 0.5rem;
  padding: 1rem;
  margin-top: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

/**
 * @description Total label
 */
const TotalLabel = styled.span`
  font-weight: 600;
`;

/**
 * @description Total value
 */
const TotalValue = styled.span`
  font-size: 1.25rem;
  font-weight: 700;
`;

/**
 * @description Calculator component
 * @param {Object} props - Component props
 * @returns {JSX.Element} Rendered calculator
 */
function Calculator({ t, lang, darkMode, mealFoods, setMealFoods }) {
  const [selectedFoodIdx, setSelectedFoodIdx] = useState('');
  const [weight, setWeight] = useState(100);
  const [selectedCooking, setSelectedCooking] = useState(cookingMethods[0]);
  const [selectedSauces, setSelectedSauces] = useState([]);

  /**
   * @description Get localized food name
   */
  const getFoodName = (food) => lang === 'zh' ? food.name : (food.nameEn || food.name);
  
  /**
   * @description Get localized cooking method name
   */
  const getCookingName = (method) => lang === 'zh' ? method.name : (method.nameEn || method.name);
  
  /**
   * @description Get localized sauce name
   */
  const getSauceName = (sauce) => lang === 'zh' ? sauce.name : (sauce.nameEn || sauce.name);

  /**
   * @description Toggle sauce selection
   * @param {Object} sauce - Sauce object to toggle
   */
  const toggleSauce = (sauce) => {
    setSelectedSauces(prev => 
      prev.includes(sauce) 
        ? prev.filter(s => s !== sauce)
        : [...prev, sauce]
    );
  };

  /**
   * @description Add current selection to meal
   */
  const addToMeal = () => {
    if (selectedFoodIdx === "") {
      alert(lang === 'zh' ? '請選擇食物' : 'Please select a food');
      return;
    }
    
    const food = foodDatabase[selectedFoodIdx];
    const baseCalories = Math.round(food.calories * weight / 100);
    const cookingCalories = selectedCooking.calChange;
    const sauceCalories = selectedSauces.reduce((sum, s) => sum + s.cal, 0);
    const totalCalories = baseCalories + cookingCalories + sauceCalories;
    const price = Math.round(calcPrice(food.price, food.weight, weight) * 10) / 10;
    
    setMealFoods(prev => [...prev, { 
      food, 
      weight, 
      cooking: getCookingName(selectedCooking), 
      sauces: [...selectedSauces], 
      totalCalories, 
      price 
    }]);
  };

  /**
   * @description Remove item from meal
   * @param {number} idx - Index of item to remove
   */
  const removeMealItem = (idx) => {
    setMealFoods(prev => prev.filter((_, i) => i !== idx));
  };

  /**
   * @description Calculate totals
   */
  const totals = mealFoods.reduce((acc, item) => ({
    calories: acc.calories + item.totalCalories,
    price: acc.price + item.price
  }), { calories: 0, price: 0 });

  return (
    <CalculatorContainer $dark={darkMode} id="calculator">
      <SectionTitle $dark={darkMode}>{t('title')}</SectionTitle>
      
      <FormGroup>
        <Label $dark={darkMode}>{t('food')}</Label>
        <Select 
          value={selectedFoodIdx} 
          onChange={(e) => setSelectedFoodIdx(e.target.value)}
          $dark={darkMode}
        >
          <option value="">-- {lang === 'zh' ? '選擇食物' : 'Select Food'} --</option>
          {foodDatabase.map((f, i) => (
            <option key={i} value={i}>{getFoodName(f)} (HK${f.price})</option>
          ))}
        </Select>
      </FormGroup>
      
      <FormGroup>
        <Label $dark={darkMode}>{t('weight')}</Label>
        <NumberInput 
          type="number" 
          value={weight}
          onChange={(e) => setWeight(parseInt(e.target.value))}
          min="10" 
          max="1000"
          $dark={darkMode}
        />
      </FormGroup>
      
      <FormGroup>
        <Label $dark={darkMode}>{t('cooking')}</Label>
        <OptionGrid>
          {cookingMethods.map((method, idx) => (
            <OptionItem 
              key={idx}
              $selected={selectedCooking === method}
              $dark={darkMode}
              onClick={() => setSelectedCooking(method)}
            >
              <OptionLabel $dark={darkMode}>{getCookingName(method)}</OptionLabel>
              <OptionCalories $dark={darkMode}>
                {method.calChange > 0 ? '+' + method.calChange : method.calChange}
              </OptionCalories>
            </OptionItem>
          ))}
        </OptionGrid>
      </FormGroup>
      
      <FormGroup>
        <Label $dark={darkMode}>{t('sauce')}</Label>
        <OptionGrid $cols="repeat(5, 1fr)">
          {sauces.map((sauce, idx) => (
            <OptionItem 
              key={idx}
              id={`sauce-${idx}`}
              $selected={selectedSauces.includes(sauce)}
              $dark={darkMode}
              onClick={() => toggleSauce(sauce)}
            >
              <OptionLabel $dark={darkMode}>{getSauceName(sauce)}</OptionLabel>
              <OptionCalories $dark={darkMode}>+{sauce.cal}</OptionCalories>
            </OptionItem>
          ))}
        </OptionGrid>
      </FormGroup>
      
      <PrimaryButton onClick={addToMeal}>
        {t('addBtn')}
      </PrimaryButton>
      
      <ResultsBox $dark={darkMode} id="mealItemsList">
        <ResultsTitle $dark={darkMode}>{t('selected')}</ResultsTitle>
        {mealFoods.length === 0 ? (
          <EmptyMessage $dark={darkMode}>
            {lang === 'zh' ? '暫時未有選擇...' : 'No items selected yet...'}
          </EmptyMessage>
        ) : (
          mealFoods.map((item, idx) => (
            <MealItemRow key={idx} $dark={darkMode}>
              <MealItemInfo $dark={darkMode}>
                <strong>{getFoodName(item.food)}</strong> {item.weight}g<br />
                <CookingLabel $dark={darkMode}>{item.cooking}</CookingLabel>
                {item.sauces.length > 0 && (
                  <SaucesLabel $dark={darkMode}>
                    + {item.sauces.map(s => getSauceName(s)).join(', ')}
                  </SaucesLabel>
                )}
              </MealItemInfo>
              <MealItemTotals>
                <ItemCalories $dark={darkMode}>{item.totalCalories} cal</ItemCalories>
                <ItemPrice $dark={darkMode}>HK${item.price.toFixed(1)}</ItemPrice>
                <RemoveButton onClick={() => removeMealItem(idx)}>×</RemoveButton>
              </MealItemTotals>
            </MealItemRow>
          ))
        )}
      </ResultsBox>
      
      <TotalBar>
        <TotalLabel>{t('total')}</TotalLabel>
        <TotalValue>
          {totals.calories} {lang === 'zh' ? '卡' : 'cal'} | HK${totals.price.toFixed(1)}
        </TotalValue>
      </TotalBar>
    </CalculatorContainer>
  );
}

export default Calculator;
