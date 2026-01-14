import React from 'react';
import { Typography, Paper, Box } from '@mui/material';

const Books = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        📘 Book Cataloguing & Categorization
      </Typography>
      <Box>
        <Typography>Add and manage books, authors, and categories here.</Typography>
      </Box>
    </Paper>
  );
};

export default Books;
