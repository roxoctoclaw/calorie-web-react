/**
 * @fileoverview Price per gram calculation utility
 * @description Calculates the price per gram for a food item based on its total price and package weight
 * @author Calorie Helper Team
 * @since 2024
 */

import { getWeightInGrams } from './getWeightInGrams';

/**
 * @description Calculates price per gram for a food item
 * @param {number} price - Total price of the package in HKD
 * @param {string} weightStr - Weight string from food database (e.g., "450g", "1kg")
 * @returns {number} Price per gram in HKD, returns 0 if inputs are invalid
 * 
 * @example
 * getPricePerGram(33.9, "450g"); // returns 0.0753... (HK$0.075 per gram)
 * 
 * @example
 * getPricePerGram(39.0, "1kg"); // returns 0.039 (HK$0.039 per gram)
 * 
 * @example
 * getPricePerGram(0, "450g"); // returns 0 (invalid price)
 */
export function getPricePerGram(price, weightStr) {
  if (!price || !weightStr) return 0;
  const grams = getWeightInGrams(weightStr);
  if (grams <= 0) return 0;
  return price / grams;
}
