/**
 * @fileoverview Traditional Chinese (Hong Kong) translation strings
 * @description Complete set of zh-HK (繁體中文) translation strings for all UI text including tabs, forms, buttons, and informational content
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Complete Traditional Chinese (Hong Kong) translation object
 * @type {Object}
 * 
 * @example
 * import { zh } from './locales/zh';
 * zh.title; // "卡路里幫手"
 * zh.tab.home; // "主頁"
 * zh.profile.age; // "年齡 (歲)"
 */
export const zh = {
    /** Application title and subtitle */
    title: "卡路里幫手",
    subtitle: "個人化減肥餐單 | 惠康/百佳價錢 | 根據你既身體數據",

    /** Tab navigation labels */
    tab: {
        home: "主頁",
        profile: "個人資料",
        search: "食物搜尋",
        calculator: "卡路里計算機",
        generator: "自動生成餐單",
        tearestaurant: "茶餐廳",
    },

    /** Home page sections */
    home: {
        heroTitle: "卡路里幫手",
        heroSubtitle: "為香港人而設的個人化減肥方案",
        ctaButton: "開始使用",
        imgEgg: "143 卡",
        imgMilk: "61 卡",
        imgToast: "207 卡",
        whyTitle: "點解整呢個？",
        whyDesc: "幫助香港人唔使估下估計算卡路里，咁就可以喺茶餐廳、惠康、百佳放心食嘢減肥。",
        featuresTitle: "卡路里幫手可以做啲咩？",
        feature1Title: "基礎代謝率計算",
        feature1Desc: "根據你既年齡、身高、體重、性別同活動量，計算每日所需卡路里",
        feature2Title: "餐單制定",
        feature2Desc: "自動生成個人化減肥餐單，根據你既目標同偏好",
        feature3Title: "超市價錢",
        feature3Desc: "顯示惠康、百佳既最新價錢，方便你既屋企煮埋一份",
        howTitle: "點樣用？",
        step1Title: "輸入個人資料",
        step1Desc: "輸入你既年齡、身高、體重，計算 BMR 同每日所需卡路里",
        step2Title: "搜尋本地食物",
        step2Desc: "搜尋茶餐廳食物同超市食材，睇埋卡路里同價錢",
        step3Title: "獲取餐單",
        step3Desc: "一click生成個人化減肥餐單，跟住食就得",
        moreTitle: "了解更多",
        github: "GitHub",
        sourcesLabel: "資料來源:",
        sourcesDesc: "卡路里數據來自 USDA FoodData Central • 價錢來自惠康及百佳香港 2024",
    },

    /** Profile form page */
    profile: {
        title: "輸入你既個人資料",
        desc: "我會根據你既年齡、身高、體重計算每日所需卡路里",
        age: "年齡 (歲)",
        height: "身高 (cm)",
        weight: "體重 (kg)",
        gender: "性別",
        male: "男性",
        female: "女性",
        activity: "活動量",
        sedentary: "很少運動 (坐為主)",
        light: "輕微運動 (每週1-3日)",
        moderate: "適中運動 (每週3-5日)",
        active: "積極運動 (每週6-7日)",
        calcBtn: "計算 BMR 同 TDEE",
        bmr: "基礎代謝率 (BMR)",
        tdee: "每日總消耗 (TDEE)",
        target: "減肥目標",
        tipsTitle: "個人化建議",
    },

    /** Food search page */
    search: {
        placeholder: "搜尋食物... (例如: 雞胸、蘋果、豆腐)",
    },

    /** Calculator page */
    calc: {
        title: "輸入你既食物同烹調方式",
        food: "選擇食物",
        weight: "份量 (克)",
        cooking: "烹調方式 (影響卡路里)",
        sauce: "醬汁/調味 (可多選)",
        addBtn: "加入餐單",
        selected: "已選擇:",
        total: "總計:",
    },

    /** Meal generator page */
    gen: {
        title: "個人化餐單生成器",
        goal: "你想:",
        lose: "減肥",
        loseCal: "-500卡/日",
        maintain: "維持",
        maintainCal: "保持而家體重",
        gain: "增肌",
        gainCal: "+300卡/日",
        diet: "偏好飲食",
        balanced: "均衡飲食",
        lowcarb: "低碳水化合物",
        highprotein: "高蛋白質",
        vegetarian: "素食",
        generateBtn: "生成個人化餐單",
    },

    /** General/utility strings */
    notFound: "冇搵到...",
    mealTime: {
        breakfast: "早餐",
        lunch: "午餐",
        dinner: "晚餐",
        snack: "小食",
    },
    tips: [
        "呢個餐單只供參考，每個人身體狀況不同",
        "建議配合適量運動",
        "每日飲 2-3 公升水",
        "進食順序: 蔬菜 -> 蛋白質 -> 碳水化合物",
    ],

    /** Cha chaan teng page */
    tea: {
        title: "香港茶餐廳美食",
        desc: "常見茶餐廳食物同飲品既卡路里參考",
        dishes: "🥢 常見主食",
        drinks: "🧋 飲品",
        selected: "已選擇:",
    },

    /** Category labels */
    categories: ["全部", "肉類", "魚類", "海鮮", "蔬菜", "水果", "主食", "蛋類", "豆類", "奶類", "芝士"],
};
