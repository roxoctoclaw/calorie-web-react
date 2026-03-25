/**
 * @description Profile component for inputting user data and calculating BMR, TDEE, and BMI
 * @param {Object} props - Component props
 * @param {function} props.t - Translation function
 * @param {Object} props.userStats - User statistics object
 * @param {function} props.setUserStats - Function to update user stats
 * @param {string} props.lang - Current language code
 * @param {boolean} props.darkMode - Whether dark mode is active
 * @returns {JSX.Element} Profile form with input fields and calculated results
 * @example
 * <Profile t={t} userStats={userStats} setUserStats={setUserStats} lang="zh" darkMode={false} />
 */
import { useState } from 'react';
import styled from 'styled-components';
import { useBMR, calcTDEE, calcTargetCalories } from '../hooks/useBMR';

/**
 * @description Main profile container
 */
const ProfileContainer = styled.div`
  background-color: ${props => props.$dark ? '#1e293b' : 'white'};
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #10b981;
  margin-bottom: 1.25rem;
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
  margin-bottom: 1.25rem;
`;

/**
 * @description Grid container for form inputs
 * @param {string} cols - Grid columns template
 */
const InputGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 1rem;
  margin-bottom: 1rem;

  @media (min-width: 768px) {
    grid-template-columns: ${props => {
      if (props.$cols === 'repeat(3, 1fr)') return 'repeat(3, 1fr)';
      if (props.$cols === 'repeat(2, 1fr)') return 'repeat(2, 1fr)';
      return 'repeat(1, 1fr)';
    }};
  }
`;

/**
 * @description Form input wrapper
 */
const InputGroup = styled.div`
  margin-bottom: ${props => props.$mb || '0'};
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
 * @description Text input field
 */
const Input = styled.input`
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
 * @description Select dropdown field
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
 * @description Primary action button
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
 * @description BMI result card with gradient
 */
const BMICard = styled.div`
  background: linear-gradient(to right, #10b981, #059669);
  color: white;
  border-radius: 0.75rem;
  padding: 1.25rem;
  text-align: center;
  margin-bottom: 1.25rem;
`;

/**
 * @description BMI value display
 */
const BMIValue = styled.div`
  font-size: 2.25rem;
  font-weight: 700;
`;

/**
 * @description BMI category label
 */
const BMICategory = styled.div`
  font-size: 1.125rem;
  opacity: 0.9;
`;

/**
 * @description Stats grid container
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
  background-color: ${props => props.$dark ? 'rgba(51, 65, 85, 0.5)' : '#f1f5f9'};
  border-radius: 0.5rem;
  padding: 1rem;
  text-align: center;
`;

/**
 * @description Stat value
 */
const StatValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #10b981;
`;

/**
 * @description Stat label
 */
const StatLabel = styled.div`
  font-size: 0.875rem;
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
`;

/**
 * @description Tips container with emerald background
 */
const TipsBox = styled.div`
  background-color: ${props => props.$dark ? 'rgba(6, 78, 59, 0.2)' : '#ecfdf5'};
  border-left: 4px solid #10b981;
  padding: 1rem;
  border-radius: 0 0.5rem 0.5rem 0;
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
 * @description Profile component for user data input
 * @param {Object} props - Component props
 * @returns {JSX.Element} Rendered profile form
 */
function Profile({ t, userStats, setUserStats, lang, darkMode }) {
  const [age, setAge] = useState(25);
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [gender, setGender] = useState('male');
  const [activity, setActivity] = useState('1.2');
  const [showResults, setShowResults] = useState(false);

  /**
   * @description Calculate BMR, TDEE, and BMI based on user inputs
   */
  const calculateStats = () => {
    const { bmr, bmi } = useBMR(weight, height, age, gender);
    const tdee = calcTDEE(bmr, activity);
    const target = calcTargetCalories(tdee, userStats.goal);
    
    setUserStats({ bmr, tdee, target, bmi, goal: userStats.goal });
    setShowResults(true);
  };

  /**
   * @description Get BMI category based on value
   * @param {number} bmi - BMI value
   * @returns {Object} Category object with zh and en labels
   */
  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { zh: "體重過輕", en: "Underweight" };
    if (bmi < 25) return { zh: "正常範圍", en: "Normal" };
    if (bmi < 30) return { zh: "輕度過重", en: "Overweight" };
    return { zh: "過重", en: "Obese" };
  };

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

  const tips = showResults ? [
    `${lang === 'zh' ? "每日攝取 " : "Daily intake "}${userStats.target}${lang === 'zh' ? " 卡路里，每週約減 0.5kg" : " calories, lose ~0.5kg/week"}`,
    `${lang === 'zh' ? "你既基礎代謝率 (BMR) 係 " : "Your BMR is "}${Math.round(userStats.bmr)}${lang === 'zh' ? " 卡路里" : " calories"}`,
  ] : [];

  return (
    <ProfileContainer $dark={darkMode} id="profile">
      <SectionTitle $dark={darkMode}>{t('title')}</SectionTitle>
      <SectionDesc $dark={darkMode}>{t('desc')}</SectionDesc>
      
      <InputGrid $cols="repeat(3, 1fr)">
        <InputGroup $mb="1rem">
          <Label $dark={darkMode}>{t('age')}</Label>
          <Input 
            type="number" 
            value={age} 
            onChange={(e) => setAge(parseInt(e.target.value))}
            min="15" 
            max="100"
            $dark={darkMode}
          />
        </InputGroup>
        <InputGroup $mb="1rem">
          <Label $dark={darkMode}>{t('height')}</Label>
          <Input 
            type="number" 
            value={height} 
            onChange={(e) => setHeight(parseInt(e.target.value))}
            min="100" 
            max="250"
            $dark={darkMode}
          />
        </InputGroup>
        <InputGroup $mb="1rem">
          <Label $dark={darkMode}>{t('weight')}</Label>
          <Input 
            type="number" 
            value={weight} 
            onChange={(e) => setWeight(parseFloat(e.target.value))}
            min="30" 
            max="300"
            $dark={darkMode}
          />
        </InputGroup>
      </InputGrid>
      
      <InputGrid $cols="repeat(2, 1fr)">
        <InputGroup $mb="1.25rem">
          <Label $dark={darkMode}>{t('gender')}</Label>
          <Select 
            value={gender} 
            onChange={(e) => setGender(e.target.value)}
            $dark={darkMode}
          >
            <option value="male">{t('male')}</option>
            <option value="female">{t('female')}</option>
          </Select>
        </InputGroup>
        <InputGroup $mb="1.25rem">
          <Label $dark={darkMode}>{t('activity')}</Label>
          <Select 
            value={activity} 
            onChange={(e) => setActivity(e.target.value)}
            $dark={darkMode}
          >
            {activityOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </Select>
        </InputGroup>
      </InputGrid>
      
      <PrimaryButton onClick={calculateStats}>
        {t('calcBtn')}
      </PrimaryButton>
      
      {showResults && (
        <div style={{ marginTop: '1.5rem' }}>
          <BMICard>
            <BMIValue>{userStats.bmi}</BMIValue>
            <BMICategory>
              {getBMICategory(userStats.bmi)[lang]}
            </BMICategory>
          </BMICard>
          
          <StatsGrid>
            <StatCard $dark={darkMode}>
              <StatValue>{userStats.bmr}</StatValue>
              <StatLabel $dark={darkMode}>{t('bmr')}</StatLabel>
            </StatCard>
            <StatCard $dark={darkMode}>
              <StatValue>{userStats.tdee}</StatValue>
              <StatLabel $dark={darkMode}>{t('tdee')}</StatLabel>
            </StatCard>
            <StatCard $dark={darkMode}>
              <StatValue>{userStats.target}</StatValue>
              <StatLabel $dark={darkMode}>{t('target')}</StatLabel>
            </StatCard>
          </StatsGrid>
          
          <TipsBox $dark={darkMode}>
            <TipsTitle>{t('tipsTitle')}</TipsTitle>
            <TipsList $dark={darkMode}>
              {tips.map((tip, idx) => <li key={idx}>{tip}</li>)}
            </TipsList>
          </TipsBox>
        </div>
      )}
    </ProfileContainer>
  );
}

export default Profile;
