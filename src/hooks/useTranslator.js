/**
 * @fileoverview Translation hook factory
 * @description Creates a translator function bound to a specific language from an i18n object
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Creates a translator function for the given language
 * @param {Object.<string, Object>} i18n - Complete i18n object with 'zh' and 'en' language keys
 * @param {'zh'|'en'} lang - Current language code
 * @returns {function(string): string} Translator function that resolves dot-notation keys
 * @example
 * const i18n = { zh: { title: "卡路里幫手" }, en: { title: "Calorie Helper" } };
 * const t = useTranslator(i18n, 'zh');
 * t('title'); // returns "卡路里幫手"
 * 
 * @example
 * const i18n = { 
 *   zh: { home: { heroTitle: "卡路里幫手" } },
 *   en: { home: { heroTitle: "Calorie Helper" } }
 * };
 * const t = useTranslator(i18n, 'en');
 * t('home.heroTitle'); // returns "Calorie Helper"
 */
export function useTranslator(i18n, lang) {
  return function t(key) {
    const keys = key.split('.');
    let val = i18n[lang];
    for (const k of keys) val = val?.[k];
    return val || key;
  };
}
