import React from 'react';
import { Box, Typography, Grid, Paper, Avatar } from '@mui/material';

import ClassIcon from '@mui/icons-material/Class';
import AssignmentIcon from '@mui/icons-material/Assignment';
import EventNoteIcon from '@mui/icons-material/EventNote';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Outlet } from 'react-router-dom';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const chartData = {
    labels: ['Students Enrolled', 'Assignments Pending', 'Upcoming Exams'],
    datasets: [
      {
        label: 'Class Stats',
        data: [50, 12, 3],
        backgroundColor: ['#42a5f5', '#ff7043', '#66bb6a'],
        borderColor: ['#fff', '#fff', '#fff'],
        borderWidth: 2,
      },
    ],
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f9f9f9' }}>


        {/* Main Content */}
        <Box sx={{ flexGrow: 1, p: 2 }}>
         
          <Box sx={{ textAlign: 'center', mt: 5, mb: 4}}>
            <Typography variant="h3" fontWeight="bold" color="primary" gutterBottom>
              Welcome to the Class Dashboard!
            </Typography>
            <Typography variant="body1">
              Manage classes, labs, attendance, and more info.
            </Typography>
          </Box>

          {/* Summary Cards */}
          <Grid container spacing={3}>
            <Grid item xs={12} sm={4}>
              <Paper elevation={6} sx={{
                p: 3, display: 'flex', flexDirection: 'column',
                alignItems: 'center', borderRadius: 3
              }}>
                <Avatar sx={{ bgcolor: '#1976d233', mb: 1 }}>
                  <ClassIcon sx={{ color: '#1976d2' }} />
                </Avatar>
                <Typography variant="h6">Students Enrolled</Typography>
                <Typography variant="h4" color="primary">240</Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Paper elevation={6} sx={{
                p: 3, display: 'flex', flexDirection: 'column',
                alignItems: 'center', borderRadius: 3
              }}>
                <Avatar sx={{ bgcolor: '#ff704333', mb: 1 }}>
                  <AssignmentIcon sx={{ color: '#ff7043' }} />
                </Avatar>
                <Typography variant="h6">Assignments Pending</Typography>
                <Typography variant="h4" color="error">12</Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Paper elevation={6} sx={{
                p: 3, display: 'flex', flexDirection: 'column',
                alignItems: 'center', borderRadius: 3
              }}>
                <Avatar sx={{ bgcolor: '#66bb6a33', mb: 1 }}>
                  <EventNoteIcon sx={{ color: '#66bb6a' }} />
                </Avatar>
                <Typography variant="h6">Upcoming Exams</Typography>
                <Typography variant="h4" color="success.main">3</Typography>
              </Paper>
            </Grid>
          </Grid>

          {/* Chart & Notifications */}
          <Grid container spacing={3} sx={{ mt: 5 }}>
            <Grid item xs={12} md={6}>
              <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
                <Typography variant="h6" gutterBottom>Class Overview</Typography>
                <Doughnut data={chartData} />
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
                <Typography variant="h6" gutterBottom>Notifications</Typography>
                <Typography>- Lab 2 maintenance on Friday</Typography>
                <Typography>- New books added to library</Typography>
                <Typography>- Class rescheduled: Chemistry → Thursday</Typography>
              </Paper>
            </Grid>
          </Grid>

          <Outlet />
        </Box>
      </Box>
    
  );
}
