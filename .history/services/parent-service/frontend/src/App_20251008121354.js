import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {
  Box,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  AccountBalanceWallet,
  People,
  Notifications,
} from "@mui/icons-material";

import ChildPerformance from "./Components/ChildPerformance";
import FeePayment from "./Components/FeePayment";
import Messaging from "./Components/Messaging";

const drawerWidth = 200;

function App() {
  const [selected, setSelected] = useState("performance");

  const handleMenuClick = (menu) => {
    setSelected(menu);
  };

  return (
    <Router>
      <Box sx={{ display: "flex" }}>
        <CssBaseline />

        {/* Topbar */}
        <AppBar position="fixed" sx={{ zIndex: 1201, backgroundColor: "#1976d2" }}>
          <Toolbar>
            <Typography variant="h6" noWrap component="div">
              Parent Dashboard
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Sidebar */}
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" },
          }}
        >
          <Toolbar />
          <List>
            <ListItemButton
              selected={selected === "performance"}
              onClick={() => handleMenuClick("performance")}
            >
              <ListItemIcon>
                <People />
              </ListItemIcon>
              <ListItemText primary="Child Performance" />
            </ListItemButton>

            <ListItemButton
              selected={selected === "fees"}
              onClick={() => handleMenuClick("fees")}
            >
              <ListItemIcon>
                <AccountBalanceWallet />
              </ListItemIcon>
              <ListItemText primary="Fee Payment" />
            </ListItemButton>

            <ListItemButton
              selected={selected === "messaging"}
              onClick={() => handleMenuClick("messaging")}
            >
              <ListItemIcon>
                <Notifications />
              </ListItemIcon>
              <ListItemText primary="Messaging" />
            </ListItemButton>
          </List>
        </Drawer>

        {/* Main Content */}
        <Box
          component="main"
          sx={{ flexGrow: 1, bgcolor: "#f5f5f5", p: 3, ml: `${drawerWidth}px` }}
        >
          <Toolbar />
          {selected === "performance" && <ChildPerformance />}
          {selected === "fees" && <FeePayment />}
          {selected === "messaging" && <Messaging />}
        </Box>
      </Box>
    </Router>
  );
}

export default App;
