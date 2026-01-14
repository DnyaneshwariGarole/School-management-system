import React, { useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  AppBar,
  Toolbar,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Button,
  TextField,
  Grid2,
} from "@mui/material";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import HistoryIcon from "@mui/icons-material/History";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [bookData, setBookData] = useState({
    name: "",
    author: "",
    category: "",
    isbn: "",
    year: "",
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    setBookData({ ...bookData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    alert("Book added successfully!");
    console.log(bookData);
    setBookData({ name: "", author: "", category: "", isbn: "", year: "" });
    setOpen(false);
  };

  const features = [
    {
      title: "Book Cataloguing",
      icon: <LibraryBooksIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      onClick: handleOpen, // open popup
    },
    {
      title: "Issue & Return",
      icon: <AutorenewIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      onClick: () => navigate("/issues"),
    },
    {
      title: "Borrowing History",
      icon: <HistoryIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      onClick: () => navigate("/history"),
    },
    {
      title: "Fine Management",
      icon: <MonetizationOnIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      onClick: () => navigate("/fines"),
    },
  ];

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
                onClick={feature.onClick}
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
                  {feature.icon}
                  <Typography variant="h6" sx={{ mt: 1 }}>
                    {feature.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Popup Dialog for Book Info */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Add New Book</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Grid2 container spacing={2}>
              <Grid2 item xs={12}>
                <TextField
                  fullWidth
                  label="Book Name"
                  name="name"
                  value={bookData.name}
                  onChange={handleChange}
                />
              </Grid2>
              <Grid2 item xs={12}>
                <TextField
                  fullWidth
                  label="Author"
                  name="author"
                  value={bookData.author}
                  onChange={handleChange}
                />
              </Grid2>
              <Grid2 item xs={12}>
                <TextField
                  fullWidth
                  label="Category"
                  name="category"
                  value={bookData.category}
                  onChange={handleChange}
                />
              </Grid2>
              <Grid2 item xs={6}>
                <TextField
                  fullWidth
                  label="ISBN"
                  name="isbn"
                  value={bookData.isbn}
                  onChange={handleChange}
                />
              </Grid2>
              <Grid2 item xs={6}>
                <TextField
                  fullWidth
                  label="Year"
                  name="year"
                  value={bookData.year}
                  onChange={handleChange}
                />
              </Grid2>
            </Grid2>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 1,
              mt: 3,
            }}
          >
            <Button onClick={handleClose} color="error">
              Cancel
            </Button>
            <Button onClick={handleSave} variant="contained" color="primary">
              Save
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Dashboard;
