import React, { useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  IconButton,
  AppBar,
  Toolbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import HistoryIcon from "@mui/icons-material/History";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import MenuBookIcon from "@mui/icons-material/MenuBook";

const Dashboard = () => {
  const [open, setOpen] = useState(false);
  const [bookData, setBookData] = useState({
    name: "",
    author: "",
    category: "",
    isbn: "",
    year: "",
  });

  const features = [
    {
      title: "Book Cataloguing",
      icon: <LibraryBooksIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      action: () => setOpen(true), // Opens popup
    },
    {
      title: "Issue & Return",
      icon: <AutorenewIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
    },
    {
      title: "Borrowing History",
      icon: <HistoryIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
    },
    {
      title: "Fine Management",
      icon: <MonetizationOnIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
    },
  ];

  const handleChange = (e) => {
    setBookData({ ...bookData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    alert("Book added successfully!");
    console.log(bookData);
    setOpen(false);
    setBookData({ name: "", author: "", category: "", isbn: "", year: "" });
  };

  return (
    <Box sx={{ bgcolor: "#f4f6f8", minHeight: "100vh" }}>
      {/* Blue Top Bar */}
      <AppBar position="static" sx={{ bgcolor: "#1976d2" }}>
        <Toolbar>
          <MenuBookIcon sx={{ mr: 1, fontSize: 28 }} />
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Library Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Dashboard Cards */}
      <Box sx={{ p: 4 }}>
        <Grid container spacing={3}>
          {features.map((feature) => (
            <Grid item xs={12} sm={6} md={3} key={feature.title}>
              <Card
                onClick={feature.action}
                sx={{
                  textAlign: "center",
                  p: 2,
                  borderRadius: 3,
                  boxShadow: 3,
                  cursor: "pointer",
                  transition: "0.3s",
                  "&:hover": { transform: "scale(1.05)", boxShadow: 6 },
                }}
              >
                <CardContent>
                  <IconButton>{feature.icon}</IconButton>
                  <Typography variant="h6" sx={{ mt: 1 }}>
                    {feature.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Popup Dialog for Book Cataloguing */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add New Book</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              margin="dense"
              label="Book Name"
              name="name"
              value={bookData.name}
              onChange={handleChange}
            />
            <TextField
              fullWidth
              margin="dense"
              label="Author"
              name="author"
              value={bookData.author}
              onChange={handleChange}
            />
            <TextField
              fullWidth
              margin="dense"
              label="Category"
              name="category"
              value={bookData.category}
              onChange={handleChange}
            />
            <TextField
              fullWidth
              margin="dense"
              label="ISBN"
              name="isbn"
              value={bookData.isbn}
              onChange={handleChange}
            />
            <TextField
              fullWidth
              margin="dense"
              label="Year"
              name="year"
              value={bookData.year}
              onChange={handleChange}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} color="error">
            Cancel
          </Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Dashboard;
