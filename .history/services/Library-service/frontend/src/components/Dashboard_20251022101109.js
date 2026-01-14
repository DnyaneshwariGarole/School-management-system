import React from 'react';
import { Box } from '@mui/material';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Dashboard = ({ children }) => {
  return (
    <Box sx={{ display: 'flex' }}>
      <Navbar />
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8, bgcolor: '#f4f6f8', minHeight: '100vh' }}>
        {children}
      </Box>
    </Box>
  );
};

export default Dashboard;
