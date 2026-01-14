import React from "react";
import { Typography, List, ListItem, ListItemText } from "@mui/material";

const Assignment = () => (
  <>
    <Typography variant="body1" sx={{ mb: 2 }}>
      Assigned students to routes:
    </Typography>
    <List>
      <ListItem><ListItemText primary="Mansi (Grade 5) → Route 1" /></ListItem>
      <ListItem><ListItemText primary="Amit (Grade 7) → Route 2" /></ListItem>
      <ListItem><ListItemText primary="Priya (Grade 8) → Route 3" /></ListItem>
    </List>
  </>
);

export default Assignment;
