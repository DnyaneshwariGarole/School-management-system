import React, { useState } from "react";
import {
  Box,
  CssBaseline,
  AppBar,
  Toolbar,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  AccountBalanceWallet,
  People,
  Notifications,
  Dashboard as DashboardIcon,
} from "@mui/icons-material";

import ChildPerformance from "./Components/ChildPerformance";
import FeePayment from "./Components/FeePayment";
import Messaging from "./Components/Messaging";
import Dashboard from "./Components/Dashboard"; // import your Dashboard component

function App() {
  const [selected, setSelected] = useState("performance");

  const handleIconClick = (menu) => {
    setSelected(menu);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <CssBaseline />

      {/* Topbar */}
      <AppBar position="fixed" sx={{ zIndex: 1201, backgroundColor: "#1976d2" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" noWrap component="div">
            Parent Dashboard
          </Typography>

          {/* Topbar Icons */}
          <Box>
            <Tooltip title="Dashboard">
              <IconButton
                color={selected === "dashboard" ? "inherit" : "default"}
                onClick={() => handleIconClick("dashboard")}
              >
                <DashboardIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Child Performance">
              <IconButton
                color={selected === "performance" ? "inherit" : "default"}
                onClick={() => handleIconClick("performance")}
              >
                <People />
              </IconButton>
            </Tooltip>

            <Tooltip title="Fee Payment">
              <IconButton
                color={selected === "fees" ? "inherit" : "default"}
                onClick={() => handleIconClick("fees")}
              >
                <AccountBalanceWallet />
              </IconButton>
            </Tooltip>

            <Tooltip title="Messaging">
              <IconButton
                color={selected === "messaging" ? "inherit" : "default"}
                onClick={() => handleIconClick("messaging")}
              >
                <Notifications />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "#f5f5f5",
          p: 3,
          mt: "64px", // space for AppBar
          display: "flex",
          flexDirection: "column",
        }}
      >
        {selected === "dashboard" && <Dashboard />}
        {selected === "performance" && <ChildPerformance />}
        {selected === "fees" && <FeePayment />}
        {selected === "messaging" && <Messaging />}
      </Box>
    </Box>
  );
}

export default App;
