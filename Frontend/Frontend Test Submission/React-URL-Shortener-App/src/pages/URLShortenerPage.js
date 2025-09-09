import React, { useState, useEffect } from 'react';
import { TextField, Button, Grid, Paper, Typography, Link } from '@mui/material';
import useLocalStorage from '../hooks/useLocalStorage';
import { validateUrl, generateOrUsePreferredShortcode } from '../utils/urlUtils';
import { addShortLink } from '../utils/storageManager';
import logger from '../utils/logger';

const URLShortenerPage = () => {
  const [data, setData] = useLocalStorage();
  const [entries, setEntries] = useState(
    Array(5).fill().map(() => ({ longUrl: '', validity: '', preferredShortcode: '' }))
  );
  const [results, setResults] = useState([]);

  useEffect(() => {
    logger.info('Navigated to URLShortenerPage');
  }, []);

  const handleChange = (index, field, value) => {
    const newEntries = [...entries];
    newEntries[index][field] = value;
    setEntries(newEntries);
  };

  const handleSubmit = () => {
    const newResults = [];
    let hasError = false;
    entries.forEach((entry, index) => {
      if (entry.longUrl.trim()) {
        if (!validateUrl(entry.longUrl)) {
          alert(`Invalid URL at entry ${index + 1}`);
          hasError = true;
          return;
        }
        const validity = parseInt(entry.validity) || 1440; // default 1 day in minutes
        if (validity <= 0) {
          alert(`Invalid validity at entry ${index + 1}`);
          hasError = true;
          return;
        }
        const shortcode = generateOrUsePreferredShortcode(entry.preferredShortcode);
        addShortLink(shortcode, entry.longUrl, validity);
        newResults.push({ shortcode, longUrl: entry.longUrl });
      }
    });
    if (!hasError) {
      setResults(newResults);
      setData({ ...data }); // trigger update
    }
  };

  return (
    <Paper sx={{ p: 2, maxWidth: 800, mx: 'auto', mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        URL Shortener
      </Typography>
      {entries.map((entry, index) => (
        <Grid container spacing={2} key={index} sx={{ mb: 2 }}>
          <Grid item xs={12} sm={4}>
            <TextField
              label="Long URL"
              value={entry.longUrl}
              onChange={(e) => handleChange(index, 'longUrl', e.target.value)}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={6} sm={2}>
            <TextField
              label="Validity (min)"
              type="number"
              value={entry.validity}
              onChange={(e) => handleChange(index, 'validity', e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={6} sm={3}>
            <TextField
              label="Preferred Shortcode"
              value={entry.preferredShortcode}
              onChange={(e) => handleChange(index, 'preferredShortcode', e.target.value)}
              fullWidth
            />
          </Grid>
        </Grid>
      ))}
      <Button variant="contained" onClick={handleSubmit} sx={{ mt: 2 }}>
        Shorten URLs
      </Button>
      {results.length > 0 && (
        <div sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom>
            Shortened URLs:
          </Typography>
          {results.map((result, index) => (
            <Typography key={index} sx={{ mb: 1 }}>
              <Link
                href={`http://localhost:3000/${result.shortcode}`}
                target="_blank"
                rel="noopener"
              >
                {`http://localhost:3000/${result.shortcode}`}
              </Link>{' '}
              → {result.longUrl}
            </Typography>
          ))}
        </div>
      )}
    </Paper>
  );
};

export default URLShortenerPage;