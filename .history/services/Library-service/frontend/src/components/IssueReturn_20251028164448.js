import React, { useState } from "react";
import {
  Typography,
  Paper,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const IssueReturn = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const rules = [
    "1️⃣ A student can issue a maximum of 3 books at a time.",
    "2️⃣ Books must be returned within 14 days from the date of issue.",
    "3️⃣ ₹5 fine will be charged per day for late returns.",
    "4️⃣ Damaged or lost books must be replaced or paid for by the borrower.",
    "5️⃣ Renewals are allowed only once, depending on book demand.",
    "6️⃣ Reference books and journals cannot be issued.",
  ];

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        🔄 Issue & Return Management
      </Typography>
      <Box sx={{ mb: 2 }}>
        <Typography>
          Track and manage book issues and returns for students and teachers.
        </Typography>
      </Box>

      {/* Button to open popup */}
      <Button
        variant="contained"
        color="primary"
        onClick={handleOpen}
        sx={{ mt: 2 }}
      >
        View Issue/Return Rules
      </Button>

      {/* Popup Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: { borderRadius: 3, p: 1 },
        }}
      >
        <DialogTitle sx={{ textAlign: "center", fontWeight: "bold" }}>
          📚 Library Issue & Return Rules
        </DialogTitle>

        <DialogContent>
          <List>
            {rules.map((rule, index) => (
              <ListItem key={index}>
                <ListItemText primary={rule} />
              </ListItem>
            ))}
          </List>
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center" }}>
          <Button onClick={handleClose} variant="contained" color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default IssueReturn;
