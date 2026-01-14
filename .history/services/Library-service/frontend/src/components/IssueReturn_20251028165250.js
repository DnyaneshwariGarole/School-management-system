import React, { useState } from "react";
import {
  Typography,
  Paper,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  List,
  ListItem,
  ListItemText,
  Button,
} from "@mui/material";

const IssueReturn = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      {/* Card (clickable) */}
      <Paper
        onClick={handleOpen}
        sx={{
          p: 3,
          cursor: "pointer",
          transition: "0.3s",
          "&:hover": { boxShadow: 6, transform: "scale(1.02)" },
        }}
      >
        <Typography variant="h5" gutterBottom>
          🔄 Issue & Return Management
        </Typography>
        <Box>
          <Typography>
            Track and manage book issues and returns for students and teachers.
          </Typography>
        </Box>
      </Paper>

      {/* Popup Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>📘 Issue & Return Rules</DialogTitle>
        <DialogContent>
          <List>
            <ListItem>
              <ListItemText primary="1️⃣ Books must be returned within 15 days of issue." />
            </ListItem>
            <ListItem>
              <ListItemText primary="2️⃣ Late returns will incur a fine of ₹5 per day." />
            </ListItem>
            <ListItem>
              <ListItemText primary="3️⃣ Damaged or lost books must be replaced or paid for." />
            </ListItem>
            <ListItem>
              <ListItemText primary="4️⃣ Maximum 3 books can be issued per student." />
            </ListItem>
            <ListItem>
              <ListItemText primary="5️⃣ Teachers can issue books for 30 days." />
            </ListItem>
          </List>

          <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            <Button variant="contained" onClick={handleClose}>
              Close
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default IssueReturn;
