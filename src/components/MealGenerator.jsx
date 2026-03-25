/**
 * @description Meal generator component that creates personalized meal plans based on user stats
 * @param {Object} props - Component props
 * @param {function} props.t - Translation function
 * @param {string} props.lang - Current language code
 * @param {Object} props.userStats - User statistics including target calories
 * @param {boolean} props.darkMode - Whether dark mode is active
 * @returns {JSX.Element} Meal generator with goal selection and generated plan display
 * @example
 * <MealGenerator t={t} lang="zh" userStats={userStats} darkMode={false} />
 */
import { useState } from 'react';
import styled from 'styled-components';
import { foodDatabase } from '../data/foodDatabase';
import { calcPrice } from '../utils/calcPrice';

/**
 * @description Main generator container
 */
const GeneratorContainer = styled.div`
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
 * @description Goal options grid
 */
const GoalGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
`;

/**
 * @description Individual goal option
 * @param {boolean} $selected - Whether this goal is selected
 * @param {boolean} $dark - Whether dark mode is active
 */
const GoalOption = styled.div`
  border: 2px solid ${props => props.$selected ? '#10b981' : (props.$dark ? '#334155' : '#e2e8f0')};
  border-radius: 0.5rem;
  padding: 0.75rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  background-color: ${props => props.$selected ? (props.$dark ? 'rgba(6, 78, 59, 0.2)' : '#ecfdf5') : 'transparent'};

  &:hover {
    border-color: #10b981;
  }
`;

/**
 * @description Goal label
 */
const GoalLabel = styled.div`
  font-weight: 600;
  color: ${props => props.$dark ? '#e2e8f0' : '#334155'};
`;

/**
 * @description Goal sublabel
 */
const GoalSublabel = styled.div`
  font-size: 0.875rem;
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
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

  &:hover {
    background-color: #059669;
  }
`;

/**
 * @description Generated plan container
 */
const PlanContainer = styled.div`
  margin-top: 1.25rem;
`;

/**
 * @description Individual meal card
 */
const MealCard = styled.div`
  background-color: ${props => props.$dark ? 'rgba(30, 41, 59, 0.5)' : '#f1f5f9'};
  border-radius: 0.5rem;
  padding: 1rem;
  margin-bottom: 1rem;
`;

/**
 * @description Meal card title
 */
const MealCardTitle = styled.div`
  font-weight: 600;
  color: #059669;
  margin-bottom: 0.5rem;
`;

/**
 * @description Meal item row
 */
const MealRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.25rem 0;
  border-bottom: 1px solid ${props => props.$dark ? '#334155' : '#e2e8f0'};

  &:last-child {
    border-bottom: none;
  }
`;

/**
 * @description Row label
 */
const RowLabel = styled.span`
  color: ${props => props.$dark ? '#e2e8f0' : '#334155'};
`;

/**
 * @description Row value
 */
const RowValue = styled.span`
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
`;

/**
 * @description Total bar
 */
const TotalBar = styled.div`
  background: linear-gradient(to right, #10b981, #059669);
  color: white;
  border-radius: 0.5rem;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

/**
 * @description Total label
 */
const TotalLabel = styled.span`
  color: white;
`;

/**
 * @description Total value
 */
const TotalValue = styled.span`
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
`;

/**
 * @description Tips box
 */
const TipsBox = styled.div`
  background-color: ${props => props.$dark ? 'rgba(6, 78, 59, 0.2)' : '#ecfdf5'};
  border-left: 4px solid #10b981;
  padding: 1rem;
  border-radius: 0 0.5rem 0.5rem 0;
  margin-top: 1rem;
`;

/**
 * @description Tips title
 */
const TipsTitle = styled.h3`
  font-weight: 600;
  color: #059669;
  margin-bottom: 0.5rem;
`;

/**
 * @description Tips list
 */
const TipsList = styled.ul`
  list-style-type: disc;
  list-style-position: inside;
  font-size: 0.875rem;
  color: ${props => props.$dark ? '#e2e8f0' : '#334155'};

  li {
    margin-bottom: 0.25rem;
  }
`;

/**
 * @description Meal generator component
 * @param {Object} props - Component props
 * @returns {JSX.Element} Rendered meal generator
 */
function MealGenerator({ t, lang, userStats, darkMode }) {
  const [goal, setGoal] = useState('maintain');
  const [dietPreference, setDietPreference] = useState('balanced');
  const [generatedPlan, setGeneratedPlan] = useState(null);

  /**
   * @description Select a goal
   * @param {string} newGoal - Goal to select
   */
  const selectGoal = (newGoal) => {
    setGoal(newGoal);
  };

  /**
   * @description Generate meal plan based on user stats
   */
  const generateMealPlan = () => {
    if (userStats.target === 0) {
      const msg = lang === 'zh' 
        ? "你仲未輸入個人資料！請先去「個人資料」輸入年齡、身高、體重，然後撳「計算 BMR 同 TDEE」。"
        : "You haven't entered your profile yet! Please go to \"Profile\" tab, enter your age, height, weight, then click \"Calculate BMR & TDEE\".";
      alert(msg);
      return;
    }
    
    const targetCalories = userStats.target;
    
    const meals = [
      { name: lang === 'zh' ? "早餐" : "Breakfast", calories: targetCalories * 0.25 },
      { name: lang === 'zh' ? "午餐" : "Lunch", calories: targetCalories * 0.35 },
      { name: lang === 'zh' ? "晚餐" : "Dinner", calories: targetCalories * 0.30 },
      { name: lang === 'zh' ? "小食" : "Snack", calories: targetCalories * 0.10 }
    ];
    
    let proteinFoods;
    if (dietPreference === 'vegetarian') {
      proteinFoods = foodDatabase.filter(f => 
        ['豆類', "Beans", '蛋類', "Eggs", '奶類', "Dairy"].includes(lang === 'zh' ? f.category : f.categoryEn)
      );
    } else {
      proteinFoods = foodDatabase.filter(f => 
        ['肉類', "Meat", '魚類', "Fish", '豆類', "Beans"].includes(lang === 'zh' ? f.category : f.categoryEn)
      );
    }
    
    const carbFoods = foodDatabase.filter(f => 
      f.category === "主食" || f.category === "Grains"
    );
    const vegFoods = foodDatabase.filter(f => 
      f.category === "蔬菜" || f.category === "Vegetables"
    );
    const fruitFoods = foodDatabase.filter(f => 
      f.category === "水果" || f.category === "Fruit"
    );
    
    const getRandom = arr => arr[Math.floor(Math.random() * arr.length)];
    
    let planItems = [];
    let totalPrice = 0;
    
    const getFoodName = (food) => lang === 'zh' ? food.name : (food.nameEn || food.name);
    
    meals.forEach(meal => {
      if (meal.calories < targetCalories * 0.08) return;
      
      const protein = getRandom(proteinFoods);
      const carb = getRandom(carbFoods);
      const veg = getRandom(vegFoods);
      
      const proteinAmt = Math.round(meal.calories * 0.4 / protein.calories * 100);
      const carbAmt = Math.round(meal.calories * 0.35 / carb.calories * 100);
      
      const pPrice = calcPrice(protein.price, protein.weight, proteinAmt);
      const cPrice = calcPrice(carb.price, carb.weight, carbAmt);
      const vPrice = calcPrice(veg.price, veg.weight, 100);
      totalPrice += pPrice + cPrice + vPrice;
      
      let mealItem = {
        name: meal.name,
        calories: Math.round(meal.calories),
        items: [
          { name: getFoodName(protein), amount: `~${proteinAmt}g` },
          { name: getFoodName(carb), amount: `~${carbAmt}g` },
          { name: getFoodName(veg), amount: '1 portion' }
        ]
      };
      
      if (meal.name !== (lang === 'zh' ? "晚餐" : "Dinner")) {
        const fruit = getRandom(fruitFoods);
        mealItem.items.push({ name: getFoodName(fruit), amount: '1 portion' });
        totalPrice += calcPrice(fruit.price, fruit.weight, 100);
      }
      
      planItems.push(mealItem);
    });
    
    if (!totalPrice || !isFinite(totalPrice) || isNaN(totalPrice)) {
      totalPrice = 0;
    }
    
    const tipsList = lang === 'zh' 
      ? ["呢個餐單只供參考，每個人身體狀況不同", "建議配合適量運動", "每日飲 2-3 公升水", "進食順序: 蔬菜 -> 蛋白質 -> 碳水化合物"]
      : ["This meal plan is for reference only, everyone's body is different", "Combine with appropriate exercise", "Drink 2-3 liters of water daily", "Eat in order: vegetables -> protein -> carbs"];
    
    setGeneratedPlan({ planItems, totalPrice, tipsList });
  };

  const goalOptions = [
    { 
      id: 'lose', 
      label: t('lose'), 
      sublabel: t('loseCal'),
    },
    { 
      id: 'maintain', 
      label: t('maintain'), 
      sublabel: t('maintainCal'),
    },
    { 
      id: 'gain', 
      label: t('gain'), 
      sublabel: t('gainCal'),
    },
  ];

  const dietOptions = [
    { value: 'balanced', label: t('balanced') },
    { value: 'lowcarb', label: t('lowcarb') },
    { value: 'highprotein', label: t('highprotein') },
    { value: 'vegetarian', label: t('vegetarian') },
  ];

  return (
    <GeneratorContainer $dark={darkMode} id="generator">
      <SectionTitle $dark={darkMode}>{t('title')}</SectionTitle>
      
      <FormGroup>
        <Label $dark={darkMode}>{t('goal')}</Label>
        <GoalGrid>
          {goalOptions.map(opt => (
            <GoalOption
              key={opt.id}
              $selected={goal === opt.id}
              $dark={darkMode}
              onClick={() => selectGoal(opt.id)}
            >
              <GoalLabel $dark={darkMode}>{opt.label}</GoalLabel>
              <GoalSublabel $dark={darkMode}>{opt.sublabel}</GoalSublabel>
            </GoalOption>
          ))}
        </GoalGrid>
      </FormGroup>
      
      <FormGroup>
        <Label $dark={darkMode}>{t('diet')}</Label>
        <Select 
          value={dietPreference} 
          onChange={(e) => setDietPreference(e.target.value)}
          $dark={darkMode}
        >
          {dietOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </Select>
      </FormGroup>
      
      <PrimaryButton onClick={generateMealPlan}>
        {t('generateBtn')}
      </PrimaryButton>
      
      {generatedPlan && (
        <PlanContainer>
          {generatedPlan.planItems.map((meal, idx) => (
            <MealCard key={idx} $dark={darkMode}>
              <MealCardTitle>{meal.name} ({meal.calories} cal)</MealCardTitle>
              {meal.items.map((item, i) => (
                <MealRow key={i} $dark={darkMode}>
                  <RowLabel $dark={darkMode}>{item.name}</RowLabel>
                  <RowValue $dark={darkMode}>{item.amount}</RowValue>
                </MealRow>
              ))}
            </MealCard>
          ))}
          
          <TotalBar>
            <TotalLabel>{lang === 'zh' ? '每日總計:' : 'Daily Total:'}</TotalLabel>
            <TotalValue>
              {userStats.target} cal | HK${generatedPlan.totalPrice.toFixed(1)}
            </TotalValue>
          </TotalBar>
          
          <TipsBox $dark={darkMode}>
            <TipsTitle>{lang === 'zh' ? '溫馨提示' : 'Tips'}</TipsTitle>
            <TipsList $dark={darkMode}>
              {generatedPlan.tipsList.map((tip, idx) => <li key={idx}>{tip}</li>)}
            </TipsList>
          </TipsBox>
        </PlanContainer>
      )}
    </GeneratorContainer>
  );
}

export default MealGenerator;
