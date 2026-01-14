import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Breadcrumbs,
  Link as MuiLink,
  Box,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ScheduleIcon from "@mui/icons-material/Schedule";
import ScienceIcon from "@mui/icons-material/Science";
import ClassIcon from "@mui/icons-material/Class";
import MasterIcon from "@mui/icons-material/MenuBook";
import { Link, useLocation, useNavigate,  } from "react-router-dom";

export default function ClassDashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { text: "Dashboard", path: "/", icon: <DashboardIcon /> },
    { text: "Master", path: "/master", icon: <MasterIcon/>},
    { text: "Class Timetable", path: "/timetable", icon: <ScheduleIcon /> },
    { text: "Labs", path: "/labs", icon: <ScienceIcon /> },
    { text: "Class Entry", path: "/class-entry", icon: <ClassIcon /> },
  ];

  //Breadcrumb path
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <Box sx={{ display: "flex" }}>
    
      <AppBar position="fixed" sx={{ bgcolor: "#1565c0", zIndex: 1201 }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
         
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton
              edge="start"
              color="inherit"
              onClick={() => (window.location.href = "http://localhost:3004/")}>
            <ArrowBackIcon />
          </IconButton>

              
            <Typography variant="h6" sx={{ ml: 1 }}>
              Class Dashboard
            </Typography>
          </Box>

          {/* Breadcrumbs*/}
          <Breadcrumbs aria-label="breadcrumb" sx={{ color: "white" }}>
            <MuiLink
              underline="hover"
              color="inherit"
              onClick={() => navigate("/")}
              sx={{ cursor: "pointer", color: "white" }}
            >
              Dashboard
            </MuiLink>
            {pathnames.map((value, index) => {
              const last = index === pathnames.length - 1;
              const to = `/${pathnames.slice(0, index + 1).join("/")}`;
              return last ? (
                <Typography color="white" key={to}>
                  {value.replace(/-/g, " ").toLowerCase()}
                </Typography>
              ) : (
                <MuiLink
                  underline="hover"
                  color="inherit"
                  onClick={() => navigate(to)}
                  key={to}
                  sx={{ cursor: "pointer", color: "white" }}
                >
                  {value.replace(/>/g, " ").toLowerCase()}
                </MuiLink>
              );
            })}
          </Breadcrumbs>
        </Toolbar>
      </AppBar>

     
      <Box
        sx={{
          width: 240,
          height: "100vh",
          bgcolor: "white",
          color: "black",
          position: "fixed",
          top: 0,
          left: 0,
          pt: "67px",
          boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
        }}
      >
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.text}
              component={Link}
              to={item.path}
              sx={{
                borderRadius: 2,
                my: 0.5,
                color: "black",
                "&:hover": { bgcolor: "#f5f5f5" },
              }}
            >
              <ListItemIcon sx={{ color: "black" }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          ))}
        </List>
      </Box>

     
    </Box>
  );
}
