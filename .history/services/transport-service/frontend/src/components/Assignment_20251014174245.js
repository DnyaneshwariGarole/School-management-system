import React from "react";
import { Typography, List, ListItem, ListItemText } from "@mui/material";

const Assignment = () => (
  <>
    <Typography variant="body1" sx={{ mb: 2 }}>
      <h3>Assign students to routes:</h3>
    </Typography>
    <List>
      <ListItem><ListItemText primary="Mansi  → Route 1" /></ListItem>
      <ListItem><ListItemText primary="Achal→ Route 2" /></ListItem>
      <ListItem><ListItemText primary="Nikita  → Route 3" /></ListItem>
    </List>
  </>
);

export default Assignment;
