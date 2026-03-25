/**
 * @description Food search component for browsing and filtering food database
 * @param {Object} props - Component props
 * @param {function} props.t - Translation function
 * @param {string} props.lang - Current language code
 * @param {boolean} props.darkMode - Whether dark mode is active
 * @returns {JSX.Element} Food search interface with category filters and food list
 * @example
 * <FoodSearch t={t} lang="zh" darkMode={false} />
 */
import { useState, useMemo } from 'react';
import styled from 'styled-components';
import { foodDatabase } from '../data/foodDatabase';
import { getCategoryName } from '../utils/categoriesMap';

/**
 * @description Main search container
 */
const SearchContainer = styled.div`
  background-color: ${props => props.$dark ? '#1e293b' : 'white'};
  border-radius: 0.75rem;
  padding: 1.25rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

/**
 * @description Search input field
 */
const SearchInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid ${props => props.$dark ? '#334155' : '#e2e8f0'};
  border-radius: 0.5rem;
  background-color: ${props => props.$dark ? '#1e293b' : 'white'};
  transition: border-color 0.2s;
  color: ${props => props.$dark ? '#e2e8f0' : '#334155'};
  margin-bottom: 1rem;

  &:focus {
    border-color: #10b981;
    outline: none;
  }
`;

/**
 * @description Category button group container
 */
const CategoryGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
`;

/**
 * @description Individual category filter button
 * @param {boolean} $active - Whether this category is selected
 * @param {boolean} $dark - Whether dark mode is active
 */
const CategoryButton = styled.button`
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;

  ${props => props.$active ? `
    background-color: #10b981;
    color: white;
  ` : `
    background-color: ${props.$dark ? '#334155' : '#f1f5f9'};
    color: ${props.$dark ? '#e2e8f0' : '#334155'};

    &:hover {
      background-color: rgba(16, 185, 129, 0.2);
    }
  `}
`;

/**
 * @description Food items list container
 */
const FoodList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

/**
 * @description Empty state message
 */
const EmptyMessage = styled.p`
  text-align: center;
  color: ${props => props.$dark ? '#64748b' : '#94a3b8'};
  padding: 2rem 0;
`;

/**
 * @description Individual food card
 */
const FoodCard = styled.div`
  background-color: ${props => props.$dark ? 'rgba(30, 41, 59, 0.5)' : '#f8fafc'};
  border-radius: 0.5rem;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

/**
 * @description Food info section
 */
const FoodInfo = styled.div`
  flex: 1;
`;

/**
 * @description Food name with source badge
 */
const FoodName = styled.div`
  font-weight: 600;
  font-size: 1.125rem;
`;

/**
 * @description Source badge component
 * @param {string} $source - Food source ('惠康' or other)
 * @param {boolean} $dark - Whether dark mode is active
 */
const SourceBadge = styled.span`
  display: inline-block;
  padding: 0.125rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 500;
  margin-right: 0.5rem;

  ${props => props.$source === '惠康' ? `
    background-color: ${props.$dark ? 'rgba(30, 58, 138, 0.3)' : '#dbeafe'};
    color: ${props.$dark ? '#93c5fd' : '#1d4ed8'};
  ` : `
    background-color: ${props.$dark ? 'rgba(88, 28, 135, 0.3)' : '#f3e8ff'};
    color: ${props.$dark ? '#d8b4fe' : '#7c3aed'};
  `}
`;

/**
 * @description Food metadata (weight, category)
 */
const FoodMeta = styled.div`
  font-size: 0.875rem;
  color: ${props => props.$dark ? '#94a3b8' : '#64748b'};
`;

/**
 * @description Food actions section
 */
const FoodActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

/**
 * @description Price display
 */
const Price = styled.div`
  color: #ef4444;
  font-weight: 600;
`;

/**
 * @description Calorie badge
 */
const CalorieBadge = styled.div`
  background-color: #10b981;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-weight: 600;
`;

/**
 * @description Food search component
 * @param {Object} props - Component props
 * @returns {JSX.Element} Rendered food search
 */
function FoodSearch({ t, lang, darkMode }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(lang === 'zh' ? '全部' : 'All');

  /**
   * @description Get localized food name
   * @param {Object} food - Food object
   * @returns {string} Localized food name
   */
  const getFoodName = (food) => lang === 'zh' ? food.name : (food.nameEn || food.name);

  const displayCategories = lang === 'zh' 
    ? ["全部", "肉類", "魚類", "海鮮", "蔬菜", "水果", "主食", "蛋類", "豆類", "奶類", "芝士"]
    : ["All", "Meat", "Fish", "Seafood", "Vegetables", "Fruit", "Grains", "Eggs", "Beans", "Dairy", "Cheese"];

  /**
   * @description Filtered foods based on search query and category
   */
  const filteredFoods = useMemo(() => {
    let foods = foodDatabase;
    
    const isAllCategory = selectedCategory === '全部' || selectedCategory === 'All';
    
    if (!isAllCategory) {
      foods = foods.filter(f => {
        const catMatch = lang === 'zh' 
          ? f.category === selectedCategory
          : f.categoryEn === selectedCategory;
        return catMatch;
      });
    }
    
    if (searchQuery) {
      foods = foods.filter(f => getFoodName(f).toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    return foods;
  }, [searchQuery, selectedCategory, lang]);

  /**
   * @description Handle category button click
   * @param {string} cat - Category to select
   */
  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    if (cat === '全部' || cat === 'All') {
      setSearchQuery('');
    }
  };

  return (
    <SearchContainer $dark={darkMode} id="search">
      <SearchInput 
        type="text" 
        placeholder={t('placeholder')}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        $dark={darkMode}
      />
      
      <CategoryGroup>
        {displayCategories.map((cat) => {
          return (
            <CategoryButton
              key={cat}
              $active={selectedCategory === cat}
              $dark={darkMode}
              onClick={() => handleCategoryClick(cat)}
            >
              {cat}
            </CategoryButton>
          );
        })}
      </CategoryGroup>
      
      <FoodList>
        {filteredFoods.length === 0 ? (
          <EmptyMessage $dark={darkMode}>{t('notFound') || 'No results found...'}</EmptyMessage>
        ) : (
          filteredFoods.map((food, idx) => (
            <FoodCard key={idx} $dark={darkMode}>
              <FoodInfo>
                <FoodName>
                  <SourceBadge $source={food.source} $dark={darkMode}>
                    {food.source}
                  </SourceBadge>
                  {getFoodName(food)}
                </FoodName>
                <FoodMeta $dark={darkMode}>
                  {food.weight} | {getCategoryName(food.category, lang)}
                </FoodMeta>
              </FoodInfo>
              <FoodActions>
                <Price>HK${food.price}</Price>
                <CalorieBadge>
                  {food.calories} cal
                </CalorieBadge>
              </FoodActions>
            </FoodCard>
          ))
        )}
      </FoodList>
    </SearchContainer>
  );
}

export default FoodSearch;
