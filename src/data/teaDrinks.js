/**
 * @fileoverview Hong Kong Cha Chaan Teng drinks database
 * @description Curated list of 15 common Hong Kong-style cafe (茶餐廳) beverages with calorie counts and descriptions in Chinese and English
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Array of cha chaan teng drinks and beverages
 * @type {Array<{
 *   name: string,
 *   nameEn: string,
 *   calories: number,
 *   desc: string,
 *   descEn: string
 * }>}
 * 
 * @example
 * teaDrinks[0];
 * // { name: "奶茶 (熱)", nameEn: "Milk Tea (Hot)", calories: 150, desc: "茶 + 淡奶", descEn: "Tea + evaporated milk" }
 * 
 * @example
 * // Finding lowest calorie drink
 * const minCal = Math.min(...teaDrinks.map(d => d.calories));
 * teaDrinks.find(d => d.calories === minCal);
 * // { name: "檸茶 (熱)", nameEn: "Lemon Tea (Hot)", calories: 80, ... }
 */
export const teaDrinks = [
  { name: "奶茶 (熱)", nameEn: "Milk Tea (Hot)", calories: 150, desc: "茶 + 淡奶", descEn: "Tea + evaporated milk" },
  { name: "奶茶 (凍)", nameEn: "Milk Tea (Iced)", calories: 180, desc: "茶 + 淡奶 + 冰", descEn: "Tea + evaporated milk + ice" },
  { name: "檸茶 (熱)", nameEn: "Lemon Tea (Hot)", calories: 80, desc: "茶 + 檸檬", descEn: "Tea + lemon" },
  { name: "檸茶 (凍)", nameEn: "Lemon Tea (Iced)", calories: 100, desc: "茶 + 檸檬 + 糖 + 冰", descEn: "Tea + lemon + sugar + ice" },
  { name: "鴛鴦", nameEn: "Yuen Yeung", calories: 180, desc: "咖啡 + 奶茶", descEn: "Coffee + milk tea" },
  { name: "檸啡", nameEn: "Lemon Coffee", calories: 120, desc: "咖啡 + 檸檬", descEn: "Coffee + lemon" },
  { name: "茶走", nameEn: "Tea with Condensed Milk", calories: 200, desc: "茶 + 煉奶", descEn: "Tea + condensed milk" },
  { name: "啡走", nameEn: "Coffee with Condensed Milk", calories: 180, desc: "咖啡 + 煉奶", descEn: "Coffee + condensed milk" },
  { name: "奶茶飛冰", nameEn: "Milk Tea Less Ice", calories: 150, desc: "少冰版本", descEn: "Less ice version" },
  { name: "檸檬可乐", nameEn: "Lemon Cola", calories: 140, desc: "可乐 + 檸檬", descEn: "Cola + lemon" },
  { name: "檸檬蘇打", nameEn: "Lemon Soda", calories: 100, desc: "蘇打水 + 檸檬", descEn: "Soda water + lemon" },
  { name: "好立克", nameEn: "Horlicks", calories: 160, desc: "熱麥芽飲品", descEn: "Hot malt drink" },
  { name: "阿華田", nameEn: "Ovaltine", calories: 150, desc: "熱朱古力飲品", descEn: "Hot chocolate drink" },
  { name: "維他朱古力", nameEn: "Vita Chocolate", calories: 180, desc: "朱古力牛奶", descEn: "Chocolate milk" },
  { name: "旺仔牛奶", nameEn: "Wang Zai Milk", calories: 120, desc: "盒裝朱古力奶", descEn: "Boxed chocolate milk" },
];
