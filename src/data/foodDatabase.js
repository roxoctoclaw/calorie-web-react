/**
 * @fileoverview Supermarket food database with HK prices
 * @description Curated list of 34 common supermarket food items from Wellcome and ParknShop Hong Kong with calorie counts, prices, and category classifications in Chinese and English
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Array of food items available at Hong Kong supermarkets
 * @type {Array<{
 *   name: string,
 *   nameEn: string,
 *   price: number,
 *   weight: string,
 *   source: '惠康'|'百佳',
 *   category: string,
 *   categoryEn: string,
 *   calories: number
 * }>}
 * 
 * @example
 * foodDatabase[0];
 * // { name: "雞胸肉 (美國無激素)", nameEn: "Chicken Breast (US Hormone-Free)", price: 33.9, weight: "450g", source: "惠康", category: "肉類", categoryEn: "Meat", calories: 165 }
 * 
 * @example
 * // Finding all vegetables
 * foodDatabase.filter(f => f.category === "蔬菜");
 * // Returns array of 8 vegetable items
 */
export const foodDatabase = [
  { name: "雞胸肉 (美國無激素)", nameEn: "Chicken Breast (US Hormone-Free)", price: 33.9, weight: "450g", source: "惠康", category: "肉類", categoryEn: "Meat", calories: 165 },
  { name: "雞脾肉 (巴西)", nameEn: "Chicken Thigh (Brazil)", price: 39.0, weight: "1kg", source: "惠康", category: "肉類", categoryEn: "Meat", calories: 209 },
  { name: "牛柳 (美國)", nameEn: "Beef Tenderloin (US)", price: 89.0, weight: "300g", source: "百佳", category: "肉類", categoryEn: "Meat", calories: 250 },
  { name: "牛肉片 (美國)", nameEn: "Beef Slices (US)", price: 45.9, weight: "300g", source: "惠康", category: "肉類", categoryEn: "Meat", calories: 250 },
  { name: "豬扒 (本地)", nameEn: "Pork Chop (Local)", price: 28.9, weight: "400g", source: "惠康", category: "肉類", categoryEn: "Meat", calories: 231 },
  { name: "三文魚柳 (挪威)", nameEn: "Salmon Fillet (Norway)", price: 68.0, weight: "300g", source: "惠康", category: "魚類", categoryEn: "Fish", calories: 208 },
  { name: "蝦 (越南)", nameEn: "Shrimp (Vietnam)", price: 45.0, weight: "400g", source: "惠康", category: "海鮮", categoryEn: "Seafood", calories: 99 },
  { name: "西蘭花", nameEn: "Broccoli", price: 12.9, weight: "400g", source: "惠康", category: "蔬菜", categoryEn: "Vegetables", calories: 34 },
  { name: "菜心", nameEn: "Chinese Broccoli", price: 8.9, weight: "300g", source: "惠康", category: "蔬菜", categoryEn: "Vegetables", calories: 20 },
  { name: "菠菜", nameEn: "Spinach", price: 9.9, weight: "250g", source: "惠康", category: "蔬菜", categoryEn: "Vegetables", calories: 23 },
  { name: "椰菜", nameEn: "Cabbage", price: 7.9, weight: "800g", source: "惠康", category: "蔬菜", categoryEn: "Vegetables", calories: 27 },
  { name: "番茄", nameEn: "Tomato", price: 6.9, weight: "400g", source: "惠康", category: "蔬菜", categoryEn: "Vegetables", calories: 18 },
  { name: "青瓜", nameEn: "Cucumber", price: 5.9, weight: "300g", source: "惠康", category: "蔬菜", categoryEn: "Vegetables", calories: 15 },
  { name: "胡蘿蔔", nameEn: "Carrot", price: 7.9, weight: "400g", source: "惠康", category: "蔬菜", categoryEn: "Vegetables", calories: 41 },
  { name: "粟米", nameEn: "Corn", price: 8.9, weight: "2條", source: "惠康", category: "蔬菜", categoryEn: "Vegetables", calories: 86 },
  { name: "薯仔", nameEn: "Potato", price: 9.9, weight: "1kg", source: "惠康", category: "蔬菜", categoryEn: "Vegetables", calories: 77 },
  { name: "蘋果 (紅)", nameEn: "Apple (Red)", price: 12.9, weight: "600g", source: "惠康", category: "水果", categoryEn: "Fruit", calories: 52 },
  { name: "香蕉", nameEn: "Banana", price: 6.9, weight: "600g", source: "惠康", category: "水果", categoryEn: "Fruit", calories: 89 },
  { name: "橙", nameEn: "Orange", price: 10.9, weight: "600g", source: "惠康", category: "水果", categoryEn: "Fruit", calories: 47 },
  { name: "西瓜", nameEn: "Watermelon", price: 15.9, weight: "2kg", source: "惠康", category: "水果", categoryEn: "Fruit", calories: 30 },
  { name: "士多啤梨", nameEn: "Strawberry", price: 25.9, weight: "250g", source: "惠康", category: "水果", categoryEn: "Fruit", calories: 32 },
  { name: "白米 (泰國)", nameEn: "White Rice (Thailand)", price: 26.9, weight: "1kg", source: "惠康", category: "主食", categoryEn: "Grains", calories: 130 },
  { name: "糙米 (有機)", nameEn: "Brown Rice (Organic)", price: 32.0, weight: "1kg", source: "百佳", category: "主食", categoryEn: "Grains", calories: 112 },
  { name: "意粉 (杜林)", nameEn: "Pasta (Durum)", price: 15.9, weight: "500g", source: "惠康", category: "主食", categoryEn: "Grains", calories: 131 },
  { name: "公仔麵", nameEn: "Instant Noodles", price: 6.5, weight: "1個", source: "惠康", category: "主食", categoryEn: "Grains", calories: 138 },
  { name: "烏冬 (日清)", nameEn: "Udon (Nissin)", price: 12.9, weight: "360g", source: "惠康", category: "主食", categoryEn: "Grains", calories: 99 },
  { name: "雞蛋 (本地)", nameEn: "Eggs (Local)", price: 15.9, weight: "10隻", source: "惠康", category: "蛋類", categoryEn: "Eggs", calories: 143 },
  { name: "豆腐 (硬)", nameEn: "Tofu (Hard)", price: 6.9, weight: "400g", source: "惠康", category: "豆類", categoryEn: "Beans", calories: 144 },
  { name: "豆腐 (軟)", nameEn: "Tofu (Soft)", price: 6.9, weight: "300g", source: "惠康", category: "豆類", categoryEn: "Beans", calories: 76 },
  { name: "豆漿", nameEn: "Soy Milk", price: 9.9, weight: "1L", source: "惠康", category: "豆類", categoryEn: "Beans", calories: 33 },
  { name: "全脂牛奶", nameEn: "Whole Milk", price: 12.9, weight: "1L", source: "惠康", category: "奶類", categoryEn: "Dairy", calories: 61 },
  { name: "脫脂牛奶", nameEn: "Skim Milk", price: 14.9, weight: "1L", source: "百佳", category: "奶類", categoryEn: "Dairy", calories: 34 },
  { name: "乳酪 (原味)", nameEn: "Yogurt (Plain)", price: 15.9, weight: "480g", source: "惠康", category: "奶類", categoryEn: "Dairy", calories: 59 },
  { name: "車打芝士", nameEn: "Cheddar Cheese", price: 22.9, weight: "200g", source: "惠康", category: "芝士", categoryEn: "Cheese", calories: 406 },
];
