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
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const FineManagement = () => {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // Dummy fine data
  const fineData = [
    { name: "Mansi", daysLate: 2, fine: 20 },
    { name: "Achal", daysLate: 5, fine: 50 },
    { name: "Nikita", daysLate: 3, fine: 30 },
    { name: "Shantanu", daysLate: 1, fine: 10 },
    { name: "Navnath", daysLate: 4, fine: 40 },
    { name: "Harsh", daysLate: 6, fine: 60 },
    { name: "Samyak", daysLate: 7, fine: 70 },
    { name: "Divyani", daysLate: 2, fine: 20 },
    { name: "Divya", daysLate: 3, fine: 30 },
    { name: "Ajay", daysLate: 5, fine: 50 },
  ];

  return (
    <Paper
      sx={{
        p: 5,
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
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth={false}
        PaperProps={{
          sx: {
            width: "95vw",
            maxWidth: "95vw",
            height: "auto",
            borderRadius: 3,
            p: 3,
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: "bold",
            textAlign: "center",
            fontSize: "1.6rem",
            mb: 1,
          }}
        >
          Fine Management Details
        </DialogTitle>

        <DialogContent>
          <Typography
            variant="body1"
            sx={{ mb: 3, textAlign: "center", fontSize: "1rem" }}
          >
            Below is the fine report based on the number of days books were returned late.
          </Typography>

          {/* Chart Section */}
          <Box
            sx={{
              width: "90vw", // 🔹 Now chart takes nearly full viewport width
              height: 400,
              mb: 4,
              mx: "auto",
              overflowX: "auto",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <BarChart
              width={1400} // 🔹 Direct control (increase this for wider chart)
              height={400}
              data={fineData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="fine" fill="#1976d2" barSize={60} />
            </BarChart>
          </Box>

          {/* Table Section */}
          <Box
            sx={{
              overflowX: "auto",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Table
              sx={{
                width: "90%",
                boxShadow: 4,
                borderRadius: 2,
                bgcolor: "#fafafa",
              }}
            >
              <TableHead>
                <TableRow sx={{ bgcolor: "#1976d2" }}>
                  <TableCell
                    sx={{ color: "white", fontWeight: "bold", fontSize: "1rem" }}
                  >
                    Name
                  </TableCell>
                  <TableCell
                    sx={{ color: "white", fontWeight: "bold", fontSize: "1rem" }}
                  >
                    Days Late
                  </TableCell>
                  <TableCell
                    sx={{ color: "white", fontWeight: "bold", fontSize: "1rem" }}
                  >
                    Fine Amount
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {fineData.map((item, index) => (
                  <TableRow key={index} hover>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.daysLate}</TableCell>
                    <TableCell>₹{item.fine}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center", mt: 2 }}>
          <Button onClick={handleClose} variant="contained" color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default FineManagement;
