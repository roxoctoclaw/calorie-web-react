/**
 * @fileoverview Sauce and condiment definitions with calorie values
 * @description List of 10 common sauces and seasonings used in Hong Kong/Chinese cooking with calorie counts per serving
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Array of sauces and condiments with localized names and calorie values
 * @type {Array<{
 *   name: string,
 *   nameEn: string,
 *   cal: number
 * }>}
 * 
 * @example
 * sauces[0];
 * // { name: "生抽", nameEn: "Light Soy Sauce", cal: 3 }
 * 
 * @example
 * // Calculate total calories from multiple sauces
 * const selectedSauces = [sauces[0], sauces[2]];
 * const totalSauceCal = selectedSauces.reduce((sum, s) => sum + s.cal, 0);
 * // totalSauceCal = 13
 */
export const sauces = [
  { name: "生抽", nameEn: "Light Soy Sauce", cal: 3 },
  { name: "老抽", nameEn: "Dark Soy Sauce", cal: 5 },
  { name: "蠔油", nameEn: "Oyster Sauce", cal: 10 },
  { name: "麻油", nameEn: "Sesame Oil", cal: 15 },
  { name: "食用油", nameEn: "Cooking Oil", cal: 40 },
  { name: "辣椒醬", nameEn: "Chili Sauce", cal: 5 },
  { name: "沙律醬", nameEn: "Salad Dressing", cal: 35 },
  { name: "茄汁", nameEn: "Ketchup", cal: 8 },
  { name: "咖喱醬", nameEn: "Curry Sauce", cal: 15 },
  { name: "蜜糖", nameEn: "Honey", cal: 21 }
];
