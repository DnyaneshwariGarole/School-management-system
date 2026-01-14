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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

const FineManagement = () => {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // Dummy fine data
  const fineData = [
    { name: "Mansi", daysLate: 2, fine: "₹20" },
    { name: "Achal", daysLate: 5, fine: "₹50" },
    { name: "Nikita", daysLate: 3, fine: "₹30" },
    { name: "Shantanu", daysLate: 1, fine: "₹10" },
    { name: "Navnath", daysLate: 4, fine: "₹40" },
    { name: "Harsh", daysLate: 6, fine: "₹60" },
    { name: "Samyak", daysLate: 7, fine: "₹70" },
    { name: "Divyani", daysLate: 2, fine: "₹20" },
    { name: "Divya", daysLate: 3, fine: "₹30" },
    { name: "Ajay", daysLate: 5, fine: "₹50" },
  ];

  return (
    <Paper
      sx={{
        p: 3,
        cursor: "pointer",
        transition: "0.3s",
        "&:hover": { transform: "scale(1.02)", boxShadow: 4 },
      }}
      onClick={handleClickOpen}
    >
      <Typography variant="h5" gutterBottom>
        💰 Fine Management
      </Typography>
      <Box>
        <Typography>Manage and monitor book fines and late returns.</Typography>
      </Box>

      {/* Fine Management Popup */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>📘 Fine Management Details</DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Below is the fine report based on the number of days books were returned late.
          </Typography>

          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Days Late</strong></TableCell>
                <TableCell><strong>Fine Amount</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {fineData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.daysLate}</TableCell>
                  <TableCell>{item.fine}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} variant="contained" color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default FineManagement;
