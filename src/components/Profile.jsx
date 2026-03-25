/**
 * @fileoverview User profile and BMR/TDEE calculator component
 * @description Form for entering personal physical data (age, height, weight, gender, activity level) and calculating BMR, TDEE, and target calories with personalized suggestions
 * @author Calorie Helper Team
 * @since 2024
 */

import { useState } from 'react';
import styled from 'styled-components';
import { useBMR, calcTDEE, calcTargetCalories } from '../hooks/useBMR';

/**
 * @description Main container with left border accent
 */
const Container = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.radius.xl};
  padding: 1.5rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  border-left: 4px solid ${props => props.theme.colors.primary};
  margin-bottom: 1.25rem;
`;

/**
 * @description Page title
 */
const Title = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
`;

/**
 * @description Page description
 */
const Description = styled.p`
  color: ${props => props.theme.colors.slate500};
  margin: 0 0 1.25rem 0;
`;

/**
 * @description Grid for form inputs
 */
const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

/**
 * @description Form group container
 */
const FormGroup = styled.div``;

/**
 * @description Label text
 */
const Label = styled.label`
  display: block;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

/**
 * @description Text input
 */
const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid ${props => props.theme.colors.slate200};
  border-radius: ${props => props.theme.radius.md};
  background: ${props => props.theme.colors.white};
  font-size: 1rem;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
  }
`;

/**
 * @description Select dropdown
 */
const Select = styled.select`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid ${props => props.theme.colors.slate200};
  border-radius: ${props => props.theme.radius.md};
  background: ${props => props.theme.colors.white};
  font-size: 1rem;
  cursor: pointer;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
  }
`;

/**
 * @description Primary action button
 */
const PrimaryButton = styled.button`
  width: 100%;
  padding: 0.75rem 1.5rem;
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.white};
  font-weight: 600;
  border: none;
  border-radius: ${props => props.theme.radius.md};
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background: ${props => props.theme.colors.primaryDark};
  }
`;

/**
 * @description Results container
 */
const ResultsContainer = styled.div`
  margin-top: 1.5rem;
`;

/**
 * @description BMI display box with gradient
 */
const BMIBox = styled.div`
  background: linear-gradient(to right, ${props => props.theme.colors.primary}, ${props => props.theme.colors.emerald600});
  color: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.radius.xl};
  padding: 1.25rem;
  text-align: center;
  margin-bottom: 1.25rem;
`;

/**
 * @description BMI value
 */
const BMIValue = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
`;

/**
 * @description BMI category
 */
const BMICategory = styled.div`
  font-size: 1.125rem;
  opacity: 0.9;
`;

/**
 * @description Stats grid
 */
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1.25rem;
`;

/**
 * @description Individual stat card
 */
const StatCard = styled.div`
  background: ${props => props.theme.colors.slate100};
  border-radius: ${props => props.theme.radius.lg};
  padding: 1rem;
  text-align: center;
`;

/**
 * @description Stat value
 */
const StatValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
`;

/**
 * @description Stat label
 */
const StatLabel = styled.div`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.slate500};
`;

/**
 * @description Tips container
 */
const TipsContainer = styled.div`
  background: ${props => props.theme.colors.emerald50};
  border-left: 4px solid ${props => props.theme.colors.primary};
  padding: 1rem;
  border-radius: 0 ${props => props.theme.radius.md} ${props => props.theme.radius.md} 0;
`;

/**
 * @description Tips title
 */
const TipsTitle = styled.h3`
  font-weight: 600;
  color: ${props => props.theme.colors.emerald600};
  margin: 0 0 0.5rem 0;
`;

/**
 * @description Tips list
 */
const TipsList = styled.ul`
  margin: 0;
  padding-left: 1.25rem;
  font-size: 0.875rem;
  list-style: disc;
  
  li {
    margin-bottom: 0.25rem;
  }
`;

/**
 * @description Profile page component for calculating BMR and TDEE
 * @param {Object} props - Component props
 * @param {function(string): string} props.t - Translator function for i18n strings
 * @param {{ bmr: number, tdee: number, target: number, bmi: number, goal: string }} props.userStats - User's calculated statistics from localStorage
 * @param {function(Object): void} props.setUserStats - Callback to update user statistics
 * @param {'zh'|'en'} props.lang - Current language code
 * @returns {JSX.Element} Profile form with inputs for physical data and calculated results display
 * @example
 * <Profile
 *   t={(key) => i18n.zh.profile[key]}
 *   userStats={{ bmr: 1661, tdee: 2575, target: 2075, bmi: 24.2, goal: 'maintain' }}
 *   setUserStats={setUserStats}
 *   lang="zh"
 * />
 */
function Profile({ t, userStats, setUserStats, lang }) {
  const [age, setAge] = useState(25);
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [gender, setGender] = useState('male');
  const [activity, setActivity] = useState('1.2');
  const [showResults, setShowResults] = useState(false);

  /**
   * @description Calculates BMR, TDEE, BMI and target calories based on form inputs
   */
  const calculateStats = () => {
    const { bmr, bmi } = useBMR(weight, height, age, gender);
    const tdee = calcTDEE(bmr, activity);
    const target = calcTargetCalories(tdee, userStats.goal);
    
    setUserStats({ bmr, tdee, target, bmi, goal: userStats.goal });
    setShowResults(true);
  };

  /**
   * @description Returns BMI category object with Chinese and English labels
   * @param {number} bmi - Body Mass Index value
   * @returns {{ zh: string, en: string }} BMI category in both languages
   */
  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { zh: "體重過輕", en: "Underweight" };
    if (bmi < 25) return { zh: "正常範圍", en: "Normal" };
    if (bmi < 30) return { zh: "輕度過重", en: "Overweight" };
    return { zh: "過重", en: "Obese" };
  };

  /**
   * Activity level options based on current language
   * @type {Array<{value: string, label: string}>}
   */
  const activityOptions = lang === 'zh' 
    ? [
        { value: "1.2", label: "很少運動 (坐為主)" },
        { value: "1.375", label: "輕微運動 (每週1-3日)" },
        { value: "1.55", label: "適中運動 (每週3-5日)" },
        { value: "1.725", label: "積極運動 (每週6-7日)" },
      ]
    : [
        { value: "1.2", label: "Sedentary (little exercise)" },
        { value: "1.375", label: "Light (1-3 days/week)" },
        { value: "1.55", label: "Moderate (3-5 days/week)" },
        { value: "1.725", label: "Active (6-7 days/week)" },
      ];

  /**
   * Personalized tips displayed after calculation
   * @type {string[]}
   */
  const tips = showResults ? [
    `${lang === 'zh' ? "每日攝取 " : "Daily intake "}${userStats.target}${lang === 'zh' ? " 卡路里，每週約減 0.5kg" : " calories, lose ~0.5kg/week"}`,
    `${lang === 'zh' ? "你既基礎代謝率 (BMR) 係 " : "Your BMR is "}${Math.round(userStats.bmr)}${lang === 'zh' ? " 卡路里" : " calories"}`,
  ] : [];

  return (
    <Container id="profile">
      <Title>{t('profile.title')}</Title>
      <Description>{t('profile.desc')}</Description>
      
      <FormGrid>
        <FormGroup>
          <Label>{t('profile.age')}</Label>
          <Input 
            type="number" 
            value={age} 
            onChange={(e) => setAge(parseInt(e.target.value))}
            min="15" 
            max="100" 
          />
        </FormGroup>
        <FormGroup>
          <Label>{t('profile.height')}</Label>
          <Input 
            type="number" 
            value={height} 
            onChange={(e) => setHeight(parseInt(e.target.value))}
            min="100" 
            max="250" 
          />
        </FormGroup>
        <FormGroup>
          <Label>{t('profile.weight')}</Label>
          <Input 
            type="number" 
            value={weight} 
            onChange={(e) => setWeight(parseFloat(e.target.value))}
            min="30" 
            max="300" 
          />
        </FormGroup>
      </FormGrid>
      
      <FormGrid>
        <FormGroup>
          <Label>{t('profile.gender')}</Label>
          <Select 
            value={gender} 
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="male">{t('profile.male')}</option>
            <option value="female">{t('profile.female')}</option>
          </Select>
        </FormGroup>
        <FormGroup style={{ gridColumn: 'span 2' }}>
          <Label>{t('profile.activity')}</Label>
          <Select 
            value={activity} 
            onChange={(e) => setActivity(e.target.value)}
          >
            {activityOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </Select>
        </FormGroup>
      </FormGrid>
      
      <PrimaryButton onClick={calculateStats}>
        {t('profile.calcBtn')}
      </PrimaryButton>
      
      {showResults && (
        <ResultsContainer>
          <BMIBox>
            <BMIValue>{userStats.bmi}</BMIValue>
            <BMICategory>{getBMICategory(userStats.bmi)[lang]}</BMICategory>
          </BMIBox>
          
          <StatsGrid>
            <StatCard>
              <StatValue>{userStats.bmr}</StatValue>
              <StatLabel>{t('profile.bmr')}</StatLabel>
            </StatCard>
            <StatCard>
              <StatValue>{userStats.tdee}</StatValue>
              <StatLabel>{t('profile.tdee')}</StatLabel>
            </StatCard>
            <StatCard>
              <StatValue>{userStats.target}</StatValue>
              <StatLabel>{t('profile.target')}</StatLabel>
            </StatCard>
          </StatsGrid>
          
          <TipsContainer>
            <TipsTitle>{t('profile.tipsTitle')}</TipsTitle>
            <TipsList>
              {tips.map((tip, idx) => <li key={idx}>{tip}</li>)}
            </TipsList>
          </TipsContainer>
        </ResultsContainer>
      )}
    </Container>
  );
}

export default Profile;
