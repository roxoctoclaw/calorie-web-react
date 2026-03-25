/**
 * @fileoverview English translation strings
 * @description Complete set of English translation strings for all UI text including tabs, forms, buttons, and informational content
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Complete English translation object
 * @type {Object}
 * 
 * @example
 * import { en } from './locales/en';
 * en.title; // "Calorie Helper"
 * en.tab.home; // "Home"
 * en.profile.age; // "Age (years)"
 */
export const en = {
    /** Application title and subtitle */
    title: "Calorie Helper",
    subtitle: "Personalized Diet Plan | HK Supermarket Prices | Based on Your Body Data",

    /** Tab navigation labels */
    tab: {
        home: "Home",
        profile: "Profile",
        search: "Food Search",
        calculator: "Calculator",
        generator: "Meal Plan",
        tearestaurant: "Cha Chaan Teng",
    },

    /** Home page sections */
    home: {
        heroTitle: "Calorie Helper",
        heroSubtitle: "Personalised Weight Loss for Hong Kong",
        ctaButton: "Get Started",
        imgEgg: "143 cal",
        imgMilk: "61 cal",
        imgToast: "207 cal",
        whyTitle: "WHY WE BUILT THIS",
        whyDesc: "Empowering Hong Kong people to lose weight without guessing calories in local cha chaan teng & Wellcome/ParknShop food.",
        featuresTitle: "WHAT IS CALORIE HELPER?",
        feature1Title: "BMR Calculator",
        feature1Desc: "Calculate your daily calorie needs based on age, height, weight, gender and activity level",
        feature2Title: "Meal Planner",
        feature2Desc: "Auto-generate personalized diet plans based on your goals and preferences",
        feature3Title: "Supermarket Prices",
        feature3Desc: "Show latest prices from Wellcome & ParknShop for home cooking",
        howTitle: "HOW TO USE",
        step1Title: "Enter Your Data",
        step1Desc: "Input your age, height, weight to calculate BMR and daily calorie needs",
        step2Title: "Search Local Foods",
        step2Desc: "Search cha chaan teng food & supermarket ingredients with calories & prices",
        step3Title: "Get Your Plan",
        step3Desc: "One-click generates personalized diet plan, just follow and eat",
        moreTitle: "MORE INFORMATION",
        github: "GitHub",
        sourcesLabel: "Data Sources:",
        sourcesDesc: "Calorie data from USDA FoodData Central • Prices from Wellcome & ParknShop Hong Kong 2024",
    },

    /** Profile form page */
    profile: {
        title: "Enter Your Personal Data",
        desc: "I'll calculate your daily calorie needs based on age, height, weight",
        age: "Age (years)",
        height: "Height (cm)",
        weight: "Weight (kg)",
        gender: "Gender",
        male: "Male",
        female: "Female",
        activity: "Activity Level",
        sedentary: "Sedentary (little exercise)",
        light: "Light (1-3 days/week)",
        moderate: "Moderate (3-5 days/week)",
        active: "Active (6-7 days/week)",
        calcBtn: "Calculate BMR & TDEE",
        bmr: "BMR",
        tdee: "TDEE",
        target: "Goal",
        tipsTitle: "Personalized Suggestions",
    },

    /** Food search page */
    search: {
        placeholder: "Search food... (e.g., chicken breast, apple, tofu)",
    },

    /** Calculator page */
    calc: {
        title: "Enter Your Food & Cooking Method",
        food: "Select Food",
        weight: "Portion (g)",
        cooking: "Cooking Method (affects calories)",
        sauce: "Sauce/Condiments (multi-select)",
        addBtn: "Add to Meal",
        selected: "Selected:",
        total: "Total:",
    },

    /** Meal generator page */
    gen: {
        title: "Personalized Meal Plan Generator",
        goal: "Your Goal:",
        lose: "Lose Weight",
        loseCal: "-500 cal/day",
        maintain: "Maintain",
        maintainCal: "Maintain current weight",
        gain: "Build Muscle",
        gainCal: "+300 cal/day",
        diet: "Diet Preference",
        balanced: "Balanced",
        lowcarb: "Low Carb",
        highprotein: "High Protein",
        vegetarian: "Vegetarian",
        generateBtn: "Generate Meal Plan",
    },

    /** General/utility strings */
    notFound: "No results found...",
    mealTime: {
        breakfast: "Breakfast",
        lunch: "Lunch",
        dinner: "Dinner",
        snack: "Snack",
    },
    tips: [
        "This meal plan is for reference only, everyone's body is different",
        "Combine with appropriate exercise",
        "Drink 2-3 liters of water daily",
        "Eat in order: vegetables -> protein -> carbs",
    ],

    /** Cha chaan teng page */
    tea: {
        title: "Cha Chaan Teng",
        desc: "Calorie reference for common Hong Kong-style cafe dishes & drinks",
        dishes: "🥢 Common Dishes",
        drinks: "🧋 Drinks",
        selected: "Selected:",
    },

    /** Category labels */
    categories: ["All", "Meat", "Fish", "Seafood", "Vegetables", "Fruit", "Grains", "Eggs", "Beans", "Dairy", "Cheese"],
};
