import React, { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  AppBar,
  Toolbar,
} from "@mui/material";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import PeopleIcon from "@mui/icons-material/People";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import LocalGasStationIcon from "@mui/icons-material/LocalGasStation";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import Route from "./Route";
import Driver from "./Driver";
import Assignment from "./Assignment";
import Fuel from "./Fuel";

const Dashboard = () => {
  const [open, setOpen] = useState(null);

  const handleOpen = (section) => setOpen(section);
  const handleClose = () => setOpen(null);

  const COLORS = ["#1976d2", "#f57c00", "#2e7d32", "#d32f2f"];

  const pieData = [
    { name: "Routes", value: 8 },
    { name: "Drivers", value: 12 },
    { name: "Assignments", value: 20 },
    { name: "Fuel Logs", value: 10 },
  ];

  const barData = [
    { name: "Jan", fuel: 200 },
    { name: "Feb", fuel: 180 },
    { name: "Mar", fuel: 220 },
    { name: "Apr", fuel: 260 },
  ];

  const cards = [
    {
      title: "Route & Vehicle Setup",
      icon: <DirectionsBusIcon fontSize="large" color="primary" />,
      section: "route",
    },
    {
      title: "Driver & Attendant Details",
      icon: <PeopleIcon fontSize="large" color="success" />,
      section: "driver",
    },
    {
      title: "Student Transport Assignment",
      icon: <AssignmentIndIcon fontSize="large" color="warning" />,
      section: "assignment",
    },
    {
      title: "Fuel & Maintenance Logs",
      icon: <LocalGasStationIcon fontSize="large" color="error" />,
      section: "fuel",
    },
  ];

  return (
    <Box sx={{ bgcolor: "#f5f6fa", minHeight: "100vh" }}>
      {/* 🔵 Top Bar */}
      <AppBar position="static" sx={{ bgcolor: "#1976d2" }}>
        <Toolbar>
          <DirectionsBusIcon sx={{ mr: 2, fontSize: 28 }} />
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Transport Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Main Dashboard Content */}
      <Box sx={{ p: 4 }}>
        {/* Cards Section */}
        <Grid container spacing={3}>
          {cards.map((card) => (
            <Grid item xs={12} sm={6} md={3} key={card.section}>
              <Paper
                elevation={4}
                sx={{
                  p: 3,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  cursor: "pointer",
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": { transform: "scale(1.05)" },
                }}
                onClick={() => handleOpen(card.section)}
              >
                <IconButton>{card.icon}</IconButton>
                <Typography variant="h6" sx={{ mt: 1 }}>
                  {card.title}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Charts Section */}
        <Grid container spacing={3} sx={{ mt: 4 }}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" gutterBottom>
                Transport Data Overview
              </Typography>
              <PieChart width={300} height={250}>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {pieData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" gutterBottom>
                Monthly Fuel Usage
              </Typography>
              <BarChart width={400} height={250} data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="fuel" fill="#1976d2" />
              </BarChart>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/* Popup Dialogs */}
      <Dialog open={open === "route"} onClose={handleClose} fullWidth>
        <DialogTitle>Route & Vehicle Setup</DialogTitle>
        <DialogContent>
          <Route />
        </DialogContent>
      </Dialog>

      <Dialog open={open === "driver"} onClose={handleClose} fullWidth>
        <DialogTitle>Driver & Attendant Details</DialogTitle>
        <DialogContent>
          <Driver />
        </DialogContent>
      </Dialog>

      <Dialog open={open === "assignment"} onClose={handleClose} fullWidth>
        <DialogTitle>Student Transport Assignment</DialogTitle>
        <DialogContent>
          <Assignment />
        </DialogContent>
      </Dialog>

      <Dialog open={open === "fuel"} onClose={handleClose} fullWidth>
        <DialogTitle>Fuel & Maintenance Logs</DialogTitle>
        <DialogContent>
          <Fuel />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Dashboard;
