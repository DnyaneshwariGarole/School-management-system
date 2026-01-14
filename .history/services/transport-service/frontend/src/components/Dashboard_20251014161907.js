// src/components/Dashboard.js
import React, { useState } from "react";
import { Box, Grid, Typography, Paper, IconButton } from "@mui/material";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import PeopleIcon from "@mui/icons-material/People";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import LocalGasStationIcon from "@mui/icons-material/LocalGasStation";
import DashboardCard from "./DashboardCard";
import ChartsSection from "./ChartsSection";
import PopupDialog from "./PopupDialog";

const Dashboard = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogTitle, setDialogTitle] = useState("");
  const [dialogContent, setDialogContent] = useState("");

  const handleOpen = (title, content) => {
    setDialogTitle(title);
    setDialogContent(content);
    setOpenDialog(true);
  };

  const handleClose = () => setOpenDialog(false);

  return (
    <Box sx={{ p: 4, backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
      <Typography variant="h4" mb={3} fontWeight="bold" color="primary">
        🚍 Transport Management Dashboard
      </Typography>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Route & Vehicle Setup"
            count={12}
            icon={<DirectionsBusIcon color="primary" fontSize="large" />}
            onClick={() =>
              handleOpen(
                "Route & Vehicle Setup",
                "Manage your school transport routes and assign vehicles to each route."
              )
            }
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Driver & Attendant Details"
            count={8}
            icon={<PeopleIcon color="success" fontSize="large" />}
            onClick={() =>
              handleOpen(
                "Driver & Attendant Details",
                "View and manage driver and attendant information such as license, contact, and route."
              )
            }
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Student Transport Assignment"
            count={120}
            icon={<AssignmentIndIcon color="warning" fontSize="large" />}
            onClick={() =>
              handleOpen(
                "Student Transport Assignment",
                "Assign students to specific routes and vehicles for daily transport tracking."
              )
            }
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Fuel & Maintenance Logs"
            count={15}
            icon={<LocalGasStationIcon color="error" fontSize="large" />}
            onClick={() =>
              handleOpen(
                "Fuel & Maintenance Logs",
                "Track vehicle fuel usage, refills, and maintenance history to monitor efficiency."
              )
            }
          />
        </Grid>
      </Grid>

      {/* Charts Section */}
      <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <ChartsSection />
      </Paper>

      {/* Popup Dialog */}
      <PopupDialog
        open={openDialog}
        onClose={handleClose}
        title={dialogTitle}
        content={dialogContent}
      />
    </Box>
  );
};

export default Dashboard;
