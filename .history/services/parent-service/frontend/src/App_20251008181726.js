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
import { ArrowBack } from "@mui/icons-material";


import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";

import { QRCodeSVG } from "qrcode.react";



function App() {
  const [selected, setSelected] = useState("dashboard");

  // modal states
  const [childModalOpen, setChildModalOpen] = useState(false);
  const [feeModalOpen, setFeeModalOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
const [qrStudent, setQrStudent] = useState(null);
const totalFees = 85000;

  const [messageModalOpen, setMessageModalOpen] = useState(false);
  

  const handleIconClick = (menu) => {
    if (menu === "performance") setChildModalOpen(true);
    else if (menu === "fees") setFeeModalOpen(true);
    else if (menu === "messaging") setMessageModalOpen(true);
    else setSelected("dashboard");//for show in background
  };

  return (
  <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
    <CssBaseline />

    <AppBar position="fixed" sx={{ zIndex: 1201, backgroundColor: "#1976d2" }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* Back Arrow */}
          <IconButton
            color="inherit"
            onClick={() => window.open("http://localhost:3004", "_blank")}
          >
            <ArrowBack />
          </IconButton>

          {/* Heading */}
          <Typography variant="h5" noWrap component="div">
            Parent Dashboard
          </Typography>
        </Box>

        {/* Icons */}
        <Box>
          <Tooltip title="Dashboard">
            <IconButton
              onClick={() => handleIconClick("dashboard")}
              sx={{
                color: selected === "dashboard" ? "#322d2dff" : "inherit",
                bgcolor: selected === "dashboard" ? "rgba(0,0,0,0.2)" : "transparent",
                "&:hover": { bgcolor: "rgba(143, 135, 135, 0.3)" },
                borderRadius: 1,
              }}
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

    {/* Main Content for dashboard */}
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        bgcolor: "#f5f5f5",
        p: 3,
        mt: "64px",
      }}
    >
      {selected === "dashboard" && <Dashboard />}
    </Box>

    {/* Popups */}
    <ChildPerformance open={childModalOpen} onClose={() => setChildModalOpen(false)} />
    
    <FeePayment
      open={feeModalOpen}
      onClose={() => setFeeModalOpen(false)}
      setQrStudent={setQrStudent}
      setQrModalOpen={setQrModalOpen}
    />

    <Dialog
      open={qrModalOpen}
      onClose={() => setQrModalOpen(false)}
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle>Pay Fees - {qrStudent?.name}</DialogTitle>
      <DialogContent
        sx={{ display: "flex", justifyContent: "center", alignItems: "center", p: 3 }}
      >
        {qrStudent && (
          <QRCodeSVG
            value={`Student:${qrStudent.name},ID:${qrStudent.id},Amount:${totalFees - qrStudent.paid}`}
            size={200}
          />
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setQrModalOpen(false)}>Close</Button>
      </DialogActions>
    </Dialog>

    <Messaging open={messageModalOpen} onClose={() => setMessageModalOpen(false)} />
  </Box>
)


export default App;
