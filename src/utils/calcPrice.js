/**
 * @fileoverview Price calculation utility for portion sizes
 * @description Calculates the price for a specific gram amount of a food item based on its per-gram price
 * @author Calorie Helper Team
 * @since 2024
 */

import { getPricePerGram } from './getPricePerGram';

/**
 * @description Calculates price for a specific portion size
 * @param {number} price - Total price of the package in HKD
 * @param {string} weightStr - Package weight string (e.g., "450g", "1kg")
 * @param {number} neededGrams - Desired portion size in grams
 * @returns {number} Price for the portion in HKD, returns 0 if inputs are invalid
 * 
 * @example
 * calcPrice(33.9, "450g", 200);
 * // Calculates price per gram: 33.9 / 450 = 0.0753
 * // Then for 200g: 0.0753 * 200 = 15.06
 * 
 * @example
 * calcPrice(39.0, "1kg", 100);
 * // Price per gram: 39.0 / 1000 = 0.039
 * // For 100g: 0.039 * 100 = 3.9
 * 
 * @example
 * calcPrice(26.9, "1kg", 150);
 * // Returns 4.035 (rounded to 4.0 by calling code)
 */
export function calcPrice(price, weightStr, neededGrams) {
  if (!price || !weightStr || !neededGrams) return 0;
  const perGram = getPricePerGram(price, weightStr);
  if (isNaN(perGram) || !isFinite(perGram)) return 0;
  return perGram * neededGrams;
}
