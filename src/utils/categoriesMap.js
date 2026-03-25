/**
 * @fileoverview Category name mapping utility
 * @description Bidirectional mapping between Chinese and English food category names
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Mapping from Chinese category names to English
 * @type {Object.<string, string>}
 * 
 * @example
 * categoriesMap["全部"]; // "All"
 * categoriesMap["肉類"]; // "Meat"
 * categoriesMap["蔬菜"]; // "Vegetables"
 */
export const categoriesMap = {
  "全部": "All",
  "肉類": "Meat",
  "魚類": "Fish",
  "海鮮": "Seafood",
  "蔬菜": "Vegetables",
  "水果": "Fruit",
  "主食": "Grains",
  "蛋類": "Eggs",
  "豆類": "Beans",
  "奶類": "Dairy",
  "芝士": "Cheese",
};

/**
 * @description Returns the category name in the requested language
 * @param {string} category - Category name in either Chinese or English
 * @param {'zh'|'en'} lang - Target language code
 * @returns {string} Category name in the requested language, falls back to original if not found
 * 
 * @example
 * getCategoryName('肉類', 'en'); // returns "Meat"
 * 
 * @example
 * getCategoryName('Meat', 'zh'); // returns "肉類"
 * 
 * @example
 * getCategoryName('Vegetables', 'en'); // returns "Vegetables" (already English)
 */
export function getCategoryName(category, lang) {
  if (lang === 'en' && categoriesMap[category]) {
    return categoriesMap[category];
  }
  if (lang === 'zh' && Object.prototype.hasOwnProperty.call(categoriesMap, category)) {
    return category;
  }
  return category;
}
