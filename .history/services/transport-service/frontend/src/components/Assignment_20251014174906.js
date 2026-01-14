import React from "react";
import { Typography, List, ListItem, ListItemText } from "@mui/material";

const Assignment = () => (
  <>
    <Typography variant="body1" sx={{ mb: 2 }}>
      <h3>Assign students to routes:</h3>
    </Typography>
    <List>
      <ListItem><ListItemText primary="Student From stop A to B  → Route 1" /></ListItem>
      <ListItem><ListItemText primary="Student from stop B to D → Route 2" /></ListItem>
      <ListItem><ListItemText primary="Student from stop E to G  → Route 3" /></ListItem>
      <ListItem><ListItemText primary="Student from stop H to J  → Route 4" /></ListItem>
      <ListItem><ListItemText primary="Student from stop K to M → Route 5" /></ListItem>
      <ListItem><ListItemText primary="Student from stop N to O → Route 6" /></ListItem>
      <ListItem><ListItemText primary="Student from stop Q to Z  → Route 7" /></ListItem>
     
    </List>
  </>
);

export default Assignment;
