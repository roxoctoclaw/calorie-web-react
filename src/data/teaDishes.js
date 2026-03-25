/**
 * @fileoverview Hong Kong Cha Chaan Teng main dishes database
 * @description Curated list of 20 common Hong Kong-style cafe (茶餐廳) main dishes with calorie counts and descriptions in Chinese and English
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Array of cha chaan teng main dishes
 * @type {Array<{
 *   name: string,
 *   nameEn: string,
 *   calories: number,
 *   desc: string,
 *   descEn: string
 * }>}
 * 
 * @example
 * teaDishes[0];
 * // { name: "叉蛋飯", nameEn: "Char Siu & Egg Rice", calories: 650, desc: "叉燒 + 煎蛋 + 白飯", descEn: "Char siu + fried egg + rice" }
 * 
 * @example
 * // Finding highest calorie dish
 * const maxCal = Math.max(...teaDishes.map(d => d.calories));
 * teaDishes.find(d => d.calories === maxCal);
 * // { name: "焗飯", nameEn: "Baked Rice", calories: 680, ... }
 */
export const teaDishes = [
  { name: "叉蛋飯", nameEn: "Char Siu & Egg Rice", calories: 650, desc: "叉燒 + 煎蛋 + 白飯", descEn: "Char siu + fried egg + rice" },
  { name: "叉燒飯", nameEn: "Char Siu Rice", calories: 550, desc: "叉燒 + 白飯", descEn: "Char siu + rice" },
  { name: "煎蛋飯", nameEn: "Egg Rice", calories: 480, desc: "煎蛋 + 白飯", descEn: "Fried egg + rice" },
  { name: "腸蛋飯", nameEn: "Rice with Sausage & Egg", calories: 580, desc: "臘腸 + 煎蛋 + 白飯", descEn: "Lun cheung + fried egg + rice" },
  { name: "火腿蛋飯", nameEn: "Ham & Egg Rice", calories: 520, desc: "火腿 + 煎蛋 + 白飯", descEn: "Ham + fried egg + rice" },
  { name: "肉片面", nameEn: "Beef Flat Noodles", calories: 480, desc: "牛肉 + 公仔麵", descEn: "Beef + flat noodles" },
  { name: "牛腩麵", nameEn: "Beef Brisket Noodles", calories: 580, desc: "牛腩 + 蛋麵", descEn: "Beef brisket + egg noodles" },
  { name: "雲吞麵", nameEn: "Wonton Noodles", calories: 420, desc: "雲吞 + 蛋麵", descEn: "Wonton + egg noodles" },
  { name: "魚蛋河", nameEn: "Fish Ball Rice Noodles", calories: 380, desc: "魚蛋 + 河粉", descEn: "Fish balls + ho fun" },
  { name: "沙爹牛肉公仔麵", nameEn: "Satay Beef Instant Noodles", calories: 520, desc: "沙爹牛肉 + 公仔麵", descEn: "Satay beef + instant noodles" },
  { name: "炒公仔麵", nameEn: "Stir-fried Instant Noodles", calories: 480, desc: "炒公仔麵", descEn: "Stir-fried instant noodles" },
  { name: "乾炒牛河", nameEn: "Stir-fried Beef Hor Fan", calories: 620, desc: "牛肉 + 河粉", descEn: "Beef + stir-fried hor fun" },
  { name: "炒蛋多士", nameEn: "Egg Toast", calories: 280, desc: "邪蛋 + Toast", descEn: "Fried egg + toast" },
  { name: "蛋牛治", nameEn: "Egg & Beef Sandwich", calories: 350, desc: "雞蛋 + 牛肉 + 麵包", descEn: "Egg + beef + bread" },
  { name: "菠蘿包", nameEn: "Pineapple Bun", calories: 280, desc: "不含牛油", descEn: "Without butter" },
  { name: "火腿蛋三文治", nameEn: "Ham & Egg Sandwich", calories: 320, desc: "火腿 + 雞蛋 + 麵包", descEn: "Ham + egg + bread" },
  { name: "西多士", nameEn: "French Toast", calories: 450, desc: "油炸麵包 + 糖漿", descEn: "Deep-fried bread + syrup" },
  { name: "焗飯", nameEn: "Baked Rice", calories: 680, desc: "芝士焗飯", descEn: "Cheese baked rice" },
  { name: "意式粉", nameEn: "Spaghetti", calories: 480, desc: "番茄意粉", descEn: "Tomato spaghetti" },
  { name: "咖喱飯", nameEn: "Curry Rice", calories: 580, desc: "咖喱 + 白飯", descEn: "Curry + rice" },
];
