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
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  LineChart,
  Line,
} from "recharts";
import Route from "./Route";
import Driver from "./Driver";
import Assignment from "./Assignment";
import Fuel from "./Fuel";

const Dashboard = () => {
  const [open, setOpen] = useState(null);

  const handleOpen = (section) => setOpen(section);
  const handleClose = () => setOpen(null);

  // Colors for charts
  const COLORS = ["#1976d2", "#f57c00", "#2e7d32", "#d32f2f"];

  // Pie chart data
  const pieData = [
    { name: "Routes", value: 8 },
    { name: "Drivers", value: 12 },
    { name: "Assignments", value: 120 },
    { name: "Fuel Logs", value: 15 },
  ];

  // Monthly fuel usage for bar chart
  const barData = [
    { month: "Jan", fuel: 200 },
    { month: "Feb", fuel: 180 },
    { month: "Mar", fuel: 220 },
    { month: "Apr", fuel: 260 },
    { month: "May", fuel: 300 },
    { month: "Jun", fuel: 280 },
  ];

  // Transport trend over months (Line chart)
  const lineData = [
    { month: "Jan", routes: 7, drivers: 10 },
    { month: "Feb", routes: 8, drivers: 11 },
    { month: "Mar", routes: 8, drivers: 12 },
    { month: "Apr", routes: 9, drivers: 12 },
    { month: "May", routes: 10, drivers: 13 },
    { month: "Jun", routes: 10, drivers: 14 },
  ];

  // Vehicle vs Student assignment data (new chart)
  const usageData = [
    { route: "Route 1", students: 30, vehicles: 2 },
    { route: "Route 2", students: 50, vehicles: 3 },
    { route: "Route 3", students: 20, vehicles: 1 },
    { route: "Route 4", students: 40, vehicles: 2 },
    { route: "Route 5", students: 15, vehicles: 1 },
    { route: "Route 6", students: 45, vehicles: 3},
    { route: "Route 7", students: 10, vehicles: 1 },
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
      title: "Student Transport Assign",
      icon: <AssignmentIndIcon fontSize="large" color="warning" />,
      section: "assignment",
    },
    {
      title: "Fuel Details",
      icon: <LocalGasStationIcon fontSize="large" color="error" />,
      section: "fuel",
    },
  ];

  return (
    <Box sx={{ bgcolor: "#f5f6fa", minHeight: "100vh" }}>
      {/*Top Bar */}
      <AppBar position="static" sx={{ bgcolor: "#1976d2" }}>
        <Toolbar>
          <DirectionsBusIcon sx={{ mr: 2, fontSize: 28 }} />
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Transport Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 4 }}>
        {/* Cards Section */}
        <Grid container spacing={3}>
          {cards.map((card) => (
            <Grid item xs={12} sm={6} md={3} key={card.section}>
              <Paper
                elevation={4}
                sx={{
                  p: 5,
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
        <Grid container spacing={5} sx={{ mt: 4 }}>
          {/* Line Chart */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" gutterBottom>
                Transport Trends
              </Typography>
              <LineChart width={500} height={300} data={lineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="routes"
                  stroke="#1976d2"
                  activeDot={{ r: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="drivers"
                  stroke="#2e7d32"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </Paper>
          </Grid>

          {/* Bar Chart */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" gutterBottom>
                Monthly Fuel Usage
              </Typography>
              <BarChart width={480} height={300} data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="fuel" fill="#1976d2" />
              </BarChart>
            </Paper>
          </Grid>

          {/* Pie Chart */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, borderRadius: 3 }}>
              <Typography variant="h6" gutterBottom>
                Transport Distribution
              </Typography>
              <PieChart width={300} height={350}>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {pieData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}`, "Count"]} />
                <Legend />
              </PieChart>
            </Paper>
          </Grid>

          {/*Vehicle vs Student*/}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" gutterBottom>
                Vehicle vs Assign Student
              </Typography>
              <BarChart
                width={550}
                height={300}
                data={usageData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="route" />
                <YAxis />
                <Tooltip formatter={(value, name) => [`${value}`, name]} />
                <Legend />
                <Bar
                  dataKey="students"
                  stackId="a"
                  fill="#1976d2"
                  onClick={() => handleOpen("assignment")}
                />
                <Bar
                  dataKey="vehicles"
                  stackId="a"
                  fill="#f57c00"
                  onClick={() => handleOpen("route")}
                />
              </BarChart>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/* Popup Dialogs */}
      <Dialog open={open === "route"} onClose={handleClose} fullWidth>
        <DialogTitle>Route & Vehicles</DialogTitle>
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
        <DialogTitle>Fuel Details</DialogTitle>
        <DialogContent>
          <Fuel />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Dashboard;
