import logger from './logger.js';

/**
 * Validates if the provided string is a valid URL.
 * @param {string} url - The URL to validate.
 * @returns {boolean} True if valid, false otherwise.
 */
export function validateUrl(url) {
  try {
    new URL(url);
    logger.info(`URL validated: ${url}`);
    return true;
  } catch (error) {
    logger.warn(`Invalid URL: ${url}`);
    return false;
  }
}

/**
 * Generates a unique 6-character alphanumeric shortcode.
 * @returns {string} The generated shortcode.
 */
export function generateShortcode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let shortcode;
  do {
    shortcode = '';
    for (let i = 0; i < 6; i++) {
      shortcode += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  } while (!isShortcodeUnique(shortcode));
  logger.info(`Generated unique shortcode: ${shortcode}`);
  return shortcode;
}
/**
 * Generates a shortcode, using preferred if provided and unique, otherwise generates a new one.
 * @param {string} preferred - The preferred shortcode.
 * @returns {string} The shortcode.
 */
export function generateOrUsePreferredShortcode(preferred) {
  if (preferred && preferred.trim() && isShortcodeUnique(preferred)) {
    logger.info(`Using preferred shortcode: ${preferred}`);
    return preferred;
  } else {
    return generateShortcode();
  }
}

/**
 * Checks if the shortcode is unique against localStorage.
 * @param {string} shortcode - The shortcode to check.
 * @returns {boolean} True if unique, false otherwise.
 */
export function isShortcodeUnique(shortcode) {
  const data = JSON.parse(localStorage.getItem('urlShortenerData') || '{}');
  const isUnique = !data[shortcode];
  if (!isUnique) {
    logger.warn(`Shortcode not unique: ${shortcode}`);
  } else {
    logger.info(`Shortcode is unique: ${shortcode}`);
  }
  return isUnique;
}