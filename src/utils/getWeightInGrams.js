/**
 * @fileoverview Weight string parsing utility
 * @description Converts various weight string formats (e.g., "450g", "1kg", "2條", "10隻") into numeric gram values for calculations
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Converts a weight/quantity string to grams
 * @param {string} weightStr - Weight string from food database (e.g., "450g", "1kg", "2條", "10隻")
 * @returns {number} Weight in grams, defaults to 100g if parsing fails
 * 
 * @example
 * getWeightInGrams("450g"); // returns 450
 * 
 * @example
 * getWeightInGrams("1kg"); // returns 1000
 * 
 * @example
 * getWeightInGrams("2條"); // returns 200 (treats as 2 × 100g units)
 * 
 * @example
 * getWeightInGrams("invalid"); // returns 100 (default)
 */
export function getWeightInGrams(weightStr) {
  if (!weightStr) return 100;
  const num = parseFloat(weightStr);
  if (isNaN(num)) return 100;
  if (weightStr.includes('kg')) return num * 1000;
  if (weightStr.includes('g')) return num;
  return num * 100;
}
