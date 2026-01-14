import React from "react";
import { Box, List, ListItem, ListItemIcon, ListItemText, Divider } from "@mui/material";
import { useNavigate } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ListAltIcon from "@mui/icons-material/ListAlt";
import ScheduleIcon from "@mui/icons-material/Schedule";

export default function Sidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { title: "Dashboard", path: "/", icon: <DashboardIcon color="primary" /> },
    { title: "Management", path: "/teachers", icon: <ListAltIcon color="primary" /> },
    { title: "Manage Schedules", path: "/manage-schedules", icon: <ScheduleIcon sx={{ color: "teal" }} /> },
  ];

  return (
    <Box
      sx={{
        width: 240,
        bgcolor: "#fff",
        height: "100vh",
        boxShadow: 3,
        p: 2,
        position: "fixed",
        left: 0,
        top: 0,
      }}
    >
      <Divider sx={{ mb: 2 }} />

      <List>
        {menuItems.map((item, index) => (
          <ListItem
           
            key={index}
            sx={{
              borderRadius: 2,
              mb: 1,
              mt: index === 0 ? 4 : 0,
              "&:hover": { bgcolor: "#f0f0f0" },
            }}
            onClick={() => navigate(item.path)}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.title} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
