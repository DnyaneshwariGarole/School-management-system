import React from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  AppBar,
  Toolbar,
} from "@mui/material";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import HistoryIcon from "@mui/icons-material/History";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: "Book Cataloguing",
      icon: <LibraryBooksIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      path: "/books",
    },
    {
      title: "Issue & Return",
      icon: <AutorenewIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      path: "/issues",
    },
    {
      title: "Borrowing History",
      icon: <HistoryIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      path: "/history",
    },
    {
      title: "Fine Management",
      icon: <MonetizationOnIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      path: "/fines",
    },
  ];

  // 🧭 Card Click Handler
  const handleNavigate = (path) => {
    console.log("Navigating to:", path);
    navigate(path);
  };

  return (
    <Box sx={{ bgcolor: "#f4f6f8", minHeight: "100vh" }}>
      {/* Blue Top Bar */}
      <AppBar position="static" sx={{ bgcolor: "#1976d2" }}>
        <Toolbar>
          <MenuBookIcon sx={{ mr: 1, fontSize: 28 }} />
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Library Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Dashboard Cards */}
      <Box sx={{ p: 4 }}>
        <Grid container spacing={3}>
          {features.map((feature) => (
            <Grid item xs={12} sm={6} md={3} key={feature.title}>
              <Card
                onClick={() => handleNavigate(feature.path)}
                sx={{
                  textAlign: "center",
                  p: 2,
                  borderRadius: 3,
                  boxShadow: 3,
                  cursor: "pointer",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: 6,
                  },
                }}
              >
                <CardContent>
                  {feature.icon}
                  <Typography variant="h6" sx={{ mt: 1 }}>
                    {feature.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default Dashboard;
