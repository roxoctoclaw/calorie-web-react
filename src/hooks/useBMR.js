/**
 * @fileoverview BMR/TDEE calculation hooks and utilities
 * @description Functions for calculating Basal Metabolic Rate, Total Daily Energy Expenditure, and target calorie goals based on physical parameters and activity levels
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Calculates Basal Metabolic Rate using the Mifflin-St Jeor equation
 * @param {number} weight - Body weight in kg (30-300)
 * @param {number} height - Height in cm (100-250)
 * @param {number} age - Age in years (15-100)
 * @param {'male'|'female'} gender - Biological sex for BMR calculation
 * @returns {{ bmr: number, bmi: number }} BMR in calories and BMI value
 * @example
 * const { bmr, bmi } = useBMR(70, 170, 25, 'male');
 * // bmr = 1661, bmi = 24.2
 * 
 * @example
 * const { bmr, bmi } = useBMR(55, 160, 30, 'female');
 * // bmr = 1296, bmi = 21.5
 */
export function useBMR(weight, height, age, gender) {
  if (!weight || !height || !age || !gender) {
    return { bmr: 0, bmi: 0 };
  }

  let bmr;
  if (gender === 'male') {
    bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
  } else {
    bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
  }

  const heightM = height / 100;
  const bmi = Math.round((weight / (heightM * heightM)) * 10) / 10;

  return { bmr: Math.round(bmr), bmi };
}

/**
 * @description Calculates Total Daily Energy Expenditure by applying activity multiplier to BMR
 * @param {number} bmr - Basal Metabolic Rate in calories
 * @param {number|string} activityMultiplier - Activity level multiplier (1.2=sedentary, 1.375=light, 1.55=moderate, 1.725=active)
 * @returns {number} TDEE in calories, rounded to nearest integer
 * @example
 * const tdee = calcTDEE(1661, 1.55);
 * // tdee = 2575
 * 
 * @example
 * const tdee = calcTDEE(1296, '1.375');
 * // tdee = 1782
 */
export function calcTDEE(bmr, activityMultiplier) {
  if (!bmr || !activityMultiplier) return 0;
  return Math.round(bmr * parseFloat(activityMultiplier));
}

/**
 * @description Calculates target daily calorie intake based on TDEE and weight goal
 * @param {number} tdee - Total Daily Energy Expenditure in calories
 * @param {'lose'|'maintain'|'gain'} goal - Weight goal identifier
 * @returns {number} Target calories; minimum 1200 for 'lose' to ensure safe deficit
 * @example
 * const target = calcTargetCalories(2575, 'lose');
 * // target = 2075 (500 calorie deficit)
 * 
 * @example
 * const target = calcTargetCalories(2575, 'gain');
 * // target = 2875 (300 calorie surplus)
 * 
 * @example
 * const target = calcTargetCalories(1500, 'lose');
 * // target = 1200 (minimum floor applied)
 */
export function calcTargetCalories(tdee, goal) {
  if (!tdee) return 0;
  if (goal === 'lose') return Math.max(tdee - 500, 1200);
  if (goal === 'gain') return tdee + 300;
  return tdee;
}
