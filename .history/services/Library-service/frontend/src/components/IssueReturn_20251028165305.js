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
  Card,
  CardContent,
} from "@mui/material";
import AutorenewIcon from "@mui/icons-material/Autorenew";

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
    <Box sx={{ p: 3 }}>
      {/* Card */}
      <Card
        onClick={handleOpen}
        sx={{
          cursor: "pointer",
          transition: "0.3s",
          "&:hover": { transform: "scale(1.05)", boxShadow: 6 },
          textAlign: "center",
          p: 2,
          width: 300,
          margin: "0 auto",
        }}
      >
        <CardContent>
          <AutorenewIcon sx={{ fontSize: 50, color: "#1976d2" }} />
          <Typography variant="h6" sx={{ mt: 1, fontWeight: "bold" }}>
            Issue & Return
          </Typography>
          <Typography variant="body2" sx={{ color: "gray", mt: 1 }}>
            Click to view issue and return rules
          </Typography>
        </CardContent>
      </Card>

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
    </Box>
  );
};

export default IssueReturn;
