/**
 * @fileoverview Food search and filtering component
 * @description Searchable and filterable list of supermarket food items with calorie and price information from Wellcome and ParknShop Hong Kong
 * @author Calorie Helper Team
 * @since 2024
 */

import { useState, useMemo } from 'react';
import styled from 'styled-components';
import { foodDatabase } from '../data/foodDatabase';
import { getCategoryName } from '../utils/categoriesMap';

/**
 * @description Main container
 */
const Container = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.radius.xl};
  padding: 1.25rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
`;

/**
 * @description Search input
 */
const SearchInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid ${props => props.theme.colors.slate200};
  border-radius: ${props => props.theme.radius.md};
  background: ${props => props.theme.colors.white};
  font-size: 1rem;
  margin-bottom: 1rem;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
  }
`;

/**
 * @description Category filter buttons container
 */
const CategoryContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
`;

/**
 * @description Category filter button
 */
const CategoryButton = styled.button`
  padding: 0.5rem 1rem;
  border-radius: ${props => props.theme.radius.full};
  font-size: 0.875rem;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
  
  background-color: ${props => props.$active 
    ? props.theme.colors.primary 
    : props.theme.colors.slate100};
  color: ${props => props.$active 
    ? props.theme.colors.white 
    : props.theme.colors.slate800};
  
  &:hover {
    background-color: ${props => props.$active 
      ? props.theme.colors.primary 
      : props.theme.colors.primary}20;
  }
`;

/**
 * @description Food items list
 */
const FoodList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

/**
 * @description Individual food card
 */
const FoodCard = styled.div`
  background: ${props => props.theme.colors.slate50};
  border-radius: ${props => props.theme.radius.md};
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
 * @description Food name
 */
const FoodName = styled.div`
  font-weight: 600;
  font-size: 1.125rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

/**
 * @description Source badge
 */
const SourceBadge = styled.span`
  display: inline-block;
  padding: 0.125rem 0.5rem;
  border-radius: ${props => props.theme.radius.sm};
  font-size: 0.75rem;
  font-weight: 500;
  background: ${props => props.$source === '惠康' 
    ? props.theme.colors.blue100 
    : props.theme.colors.purple100};
  color: ${props => props.$source === '惠康' 
    ? props.theme.colors.blue700 
    : props.theme.colors.purple700};
`;

/**
 * @description Food meta info
 */
const FoodMeta = styled.div`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.slate500};
`;

/**
 * @description Food values section
 */
const FoodValues = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

/**
 * @description Price text
 */
const PriceText = styled.div`
  color: ${props => props.theme.colors.red500};
  font-weight: 600;
`;

/**
 * @description Calorie badge
 */
const CalorieBadge = styled.div`
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.white};
  padding: 0.25rem 0.75rem;
  border-radius: ${props => props.theme.radius.full};
  font-weight: 600;
`;

/**
 * @description Empty state message
 */
const EmptyMessage = styled.p`
  text-align: center;
  color: ${props => props.theme.colors.slate400};
  padding: 2rem 0;
`;

/**
 * @description Food search component with category filtering and text search
 * @param {Object} props - Component props
 * @param {function(string): string} props.t - Translator function for i18n strings
 * @param {'zh'|'en'} props.lang - Current language code
 * @returns {JSX.Element} Search input, category filter buttons, and scrollable food item list
 * @example
 * <FoodSearch
 *   t={(key) => i18n.zh.search[key]}
 *   lang="zh"
 * />
 */
function FoodSearch({ t, lang }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(lang === 'zh' ? '全部' : 'All');

  /**
   * @description Returns localized food name based on current language
   */
  const getFoodName = (food) => lang === 'zh' ? food.name : (food.nameEn || food.name);

  /**
   * Category display labels based on language
   * @type {string[]}
   */
  const displayCategories = lang === 'zh' 
    ? ["全部", "肉類", "魚類", "海鮮", "蔬菜", "水果", "主食", "蛋類", "豆類", "奶類", "芝士"]
    : ["All", "Meat", "Fish", "Seafood", "Vegetables", "Fruit", "Grains", "Eggs", "Beans", "Dairy", "Cheese"];

  /**
   * @description Memoized filtered food list based on category and search query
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
   * @description Handles category button click
   */
  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    if (cat === '全部' || cat === 'All') {
      setSearchQuery('');
    }
  };

  return (
    <Container id="search">
      <SearchInput 
        type="text" 
        placeholder={t('search.placeholder')}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      
      <CategoryContainer>
        {displayCategories.map((cat) => (
          <CategoryButton
            key={cat}
            $active={selectedCategory === cat}
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </CategoryButton>
        ))}
      </CategoryContainer>
      
      <FoodList>
        {filteredFoods.length === 0 ? (
          <EmptyMessage>{t('notFound') || 'No results found...'}</EmptyMessage>
        ) : (
          filteredFoods.map((food, idx) => (
            <FoodCard key={idx}>
              <FoodInfo>
                <FoodName>
                  <SourceBadge $source={food.source}>{food.source}</SourceBadge>
                  {getFoodName(food)}
                </FoodName>
                <FoodMeta>
                  {food.weight} | {getCategoryName(food.category, lang)}
                </FoodMeta>
              </FoodInfo>
              <FoodValues>
                <PriceText>HK${food.price}</PriceText>
                <CalorieBadge>{food.calories} cal</CalorieBadge>
              </FoodValues>
            </FoodCard>
          ))
        )}
      </FoodList>
    </Container>
  );
}

export default FoodSearch;
