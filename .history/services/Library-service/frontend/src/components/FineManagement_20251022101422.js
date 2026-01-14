import React from 'react';
import { Typography, Paper, Box } from '@mui/material';

const FineManagement = () => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        💰 Fine Management
      </Typography>
      <Box>
        <Typography>Monitor and update library fines for late returns.</Typography>
      </Box>
    </Paper>
  );
};

export default FineManagement;
