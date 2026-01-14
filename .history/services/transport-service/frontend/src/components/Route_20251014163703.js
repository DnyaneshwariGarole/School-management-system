import React from "react";
import { Typography, List, ListItem, ListItemText } from "@mui/material";

const Route = () => (
  <>
    <Typography variant="body1" sx={{ mb: 2 }}>
      Current active routes and assigned vehicles:
    </Typography>
    <List>
      <ListItem><ListItemText primary="Route 1 - Bus MH12AB1234" /></ListItem>
      <ListItem><ListItemText primary="Route 2 - Bus MH12CD5678" /></ListItem>
      <ListItem><ListItemText primary="Route 3 - Van MH14EF4321" /></ListItem>
    </List>
  </>
);

export default Route;
