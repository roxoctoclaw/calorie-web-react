/**
 * @fileoverview Translation function factory
 * @description Creates a translator function that resolves dot-notation keys against an i18n object for a specific language
 * @author Calorie Helper Team
 * @since 2024
 */

/**
 * @description Creates a translator function bound to a specific language
 * @param {Object.<string, Object>} i18n - Complete i18n object containing translations for all languages
 * @param {'zh'|'en'} lang - Language code to use for translation lookup
 * @returns {function(string): string} Translator function that accepts dot-notation keys
 * 
 * @example
 * const i18n = { 
 *   zh: { title: "卡路里幫手", tab: { home: "主頁" } },
 *   en: { title: "Calorie Helper", tab: { home: "Home" } }
 * };
 * 
 * const t = createTranslator(i18n, 'zh');
 * t('title'); // "卡路里幫手"
 * t('tab.home'); // "主頁"
 * 
 * @example
 * const tEn = createTranslator(i18n, 'en');
 * tEn('title'); // "Calorie Helper"
 * tEn('tab.home'); // "Home"
 * 
 * @example
 * // Falls back to key itself if not found
 * const t = createTranslator(i18n, 'zh');
 * t('nonexistent.key'); // "nonexistent.key"
 */
export function createTranslator(i18n, lang) {
  return function t(key) {
    const keys = key.split('.');
    let val = i18n[lang];
    for (const k of keys) val = val?.[k];
    return val || key;
  };
}
