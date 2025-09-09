import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { loadData, updateClicks } from '../utils/storageManager';
import logger from '../utils/logger';

const RedirectHandler = () => {
  const { shortcode } = useParams();

  useEffect(() => {
    const data = loadData();
    if (data[shortcode]) {
      const originalUrl = data[shortcode].originalUrl;
      updateClicks(shortcode);
      logger.info(`Redirecting ${shortcode} to ${originalUrl}`);
      window.location.replace(originalUrl);
    } else {
      logger.warn(`Shortcode not found: ${shortcode}`);
      // Redirect to home or show error
      window.location.replace('/');
    }
  }, [shortcode]);

  return null; // This component doesn't render anything
};

export default RedirectHandler;