// src/components/DashboardCard.js
import React from "react";
import { Paper, Box, Typography, IconButton } from "@mui/material";

const DashboardCard = ({ title, count, icon, onClick }) => {
  return (
    <Paper
      onClick={onClick}
      sx={{
        p: 3,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        cursor: "pointer",
        borderRadius: 3,
        boxShadow: 3,
        transition: "0.3s",
        "&:hover": { transform: "scale(1.05)" },
      }}
    >
      <Box>
        <Typography variant="h6" color="textSecondary">
          {title}
        </Typography>
        <Typography variant="h5" fontWeight="bold">
          {count}
        </Typography>
      </Box>
      <IconButton>{icon}</IconButton>
    </Paper>
  );
};

export default DashboardCard;
