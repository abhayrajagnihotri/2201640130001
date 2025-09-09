import logger from './logger.js';

const STORAGE_KEY = 'urlShortenerData';

/**
 * Saves the urlShortenerData to localStorage.
 * @param {object} data - The data to save.
 */
export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    logger.info('Data saved to localStorage');
  } catch (error) {
    logger.error(`Failed to save data: ${error.message}`);
  }
}

/**
 * Retrieves the urlShortenerData from localStorage.
 * @returns {object} The retrieved data or an empty object if none.
 */
export function loadData() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    logger.info('Data loaded from localStorage');
    return data;
  } catch (error) {
    logger.error(`Failed to load data: ${error.message}`);
    return {};
  }
}

/**
 * Adds a new short link to the data.
 * @param {string} shortcode - The shortcode.
 * @param {string} originalUrl - The original URL.
 * @param {number} validityMinutes - Validity in minutes.
 */
export function addShortLink(shortcode, originalUrl, validityMinutes) {
  const data = loadData();
  const creationDate = new Date().toISOString();
  const expiryDate = new Date(Date.now() + validityMinutes * 60 * 1000).toISOString();
  data[shortcode] = { originalUrl, clicks: 0, creationDate, expiryDate, clickTimestamps: [] };
  saveData(data);
  logger.info(`Added new short link: ${shortcode} -> ${originalUrl}, expires: ${expiryDate}`);
}

/**
 * Updates the click count for a shortcode.
 * @param {string} shortcode - The shortcode.
 */
export function updateClicks(shortcode) {
  const data = loadData();
  if (data[shortcode]) {
    data[shortcode].clicks += 1;
    data[shortcode].clickTimestamps.push(new Date().toISOString());
    saveData(data);
    logger.info(`Updated clicks for ${shortcode}: ${data[shortcode].clicks}`);
  } else {
    logger.warn(`Shortcode not found for update: ${shortcode}`);
  }
}

/**
 * Retrieves all urlShortenerData.
 * @returns {object} The complete data.
 */
export function getAllData() {
  const data = loadData();
  logger.info('Retrieved all data');
  return data;
}