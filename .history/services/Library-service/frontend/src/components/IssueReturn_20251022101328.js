import React from 'react';
import { Typography, Paper, Box } from '@mui/material';

const IssueReturn = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        🔄 Issue & Return Management
      </Typography>
      <Box>
        <Typography>Track and manage book issues and returns for students and teachers.</Typography>
      </Box>
    </Paper>
  );
};

export default IssueReturn;
