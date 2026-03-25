/**
 * @fileoverview Cooking method definitions with calorie adjustments
 * @description List of 8 common cooking methods used in Hong Kong/Chinese cuisine with calorie change values indicating extra calories added compared to basic preparation
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Array of cooking methods with localized names and calorie impact
 * @type {Array<{
 *   name: string,
 *   nameEn: string,
 *   calChange: number
 * }>}
 * 
 * @example
 * cookingMethods[0];
 * // { name: "白灼/水煮", nameEn: "Boiled/Steamed", calChange: 0 }
 * 
 * @example
 * // Finding deep-fried method
 * cookingMethods.find(m => m.name.includes('炸'));
 * // { name: "炸", nameEn: "Deep-fried", calChange: 150 }
 */
export const cookingMethods = [
  { name: "白灼/水煮", nameEn: "Boiled/Steamed", calChange: 0 },
  { name: "蒸", nameEn: "Steamed", calChange: 0 },
  { name: "烤/焗", nameEn: "Baked", calChange: 0 },
  { name: "煎 (少油)", nameEn: "Pan-fried (less oil)", calChange: 40 },
  { name: "炒", nameEn: "Stir-fried", calChange: 60 },
  { name: "炸", nameEn: "Deep-fried", calChange: 150 },
  { name: "燒烤", nameEn: "Grilled", calChange: 20 },
  { name: "微波", nameEn: "Microwave", calChange: 0 }
];
