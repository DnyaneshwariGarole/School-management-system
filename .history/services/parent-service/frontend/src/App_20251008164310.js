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

import FeePayment from "./Components/FeePayment";
import Messaging from "./Components/Messaging";
import Dashboard from "./Components/Dashboard";
import ChildPerformance from "./Components/ChildPerformance";

function App() {
  const [selected, setSelected] = useState("dashboard");

  // modal states
  const [childModalOpen, setChildModalOpen] = useState(false);
  const [feeModalOpen, setFeeModalOpen] = useState(false);
  const [messageModalOpen, setMessageModalOpen] = useState(false);

  const handleIconClick = (menu) => {
    if (menu === "performance") setChildModalOpen(true);
    else if (menu === "fees") setFeeModalOpen(true);
    else if (menu === "messaging") setMessageModalOpen(true);
    else setSelected("dashboard");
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
              <IconButton onClick={() => handleIconClick("performance")}>
                <People />
              </IconButton>
            </Tooltip>

            <Tooltip title="Fee Payment">
              <IconButton onClick={() => handleIconClick("fees")}>
                <AccountBalanceWallet />
              </IconButton>
            </Tooltip>

            <Tooltip title="Messaging">
              <IconButton onClick={() => handleIconClick("messaging")}>
                <Notifications />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content (only Dashboard stays as a page) */}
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
      </Box>

      {/* Popups */}
      <ChildPerformance open={childModalOpen} onClose={() => setChildModalOpen(false)} />
      <FeePayment open={feeModalOpen} onClose={() => setFeeModalOpen(false)} />
      <Messaging open={messageModalOpen} onClose={() => setMessageModalOpen(false)} />
    </Box>
  );
}

export default App;
