import React from 'react';
import { Typography, Paper, Box } from '@mui/material';

const BorrowHistory = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        👩‍🏫 Borrowing History
      </Typography>
      <Box>
        <Typography>View borrowing history of students and teachers.</Typography>
      </Box>
    </Paper>
  );
};

export default BorrowHistory;
