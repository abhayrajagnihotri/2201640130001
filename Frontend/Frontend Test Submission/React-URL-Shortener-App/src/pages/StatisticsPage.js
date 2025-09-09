import React, { useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import useLocalStorage from '../hooks/useLocalStorage';
import logger from '../utils/logger';

const StatisticsPage = () => {
  const [data] = useLocalStorage();

  useEffect(() => {
    logger.info('Navigated to StatisticsPage');
  }, []);

  const rows = Object.entries(data).map(([shortcode, info]) => ({
    shortcode,
    originalUrl: info.originalUrl,
    creationDate: new Date(info.creationDate).toLocaleString(),
    expiryDate: new Date(info.expiryDate).toLocaleString(),
    clicks: info.clicks,
    clickTimestamps: info.clickTimestamps || [],
  }));

  return (
    <Paper sx={{ p: 2, maxWidth: 1200, mx: 'auto', mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        URL Statistics
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Short URL</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Creation Date</TableCell>
              <TableCell>Expiry Date</TableCell>
              <TableCell>Total Clicks</TableCell>
              <TableCell>Details</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.shortcode}>
                <TableCell>{`http://localhost:3000/${row.shortcode}`}</TableCell>
                <TableCell>{row.originalUrl}</TableCell>
                <TableCell>{row.creationDate}</TableCell>
                <TableCell>{row.expiryDate}</TableCell>
                <TableCell>{row.clicks}</TableCell>
                <TableCell>
                  <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>Click Details</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      {row.clickTimestamps.length > 0 ? (
                        row.clickTimestamps.map((timestamp, idx) => (
                          <Typography key={idx}>
                            {new Date(timestamp).toLocaleString()}
                          </Typography>
                        ))
                      ) : (
                        <Typography>No clicks yet</Typography>
                      )}
                    </AccordionDetails>
                  </Accordion>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default StatisticsPage;