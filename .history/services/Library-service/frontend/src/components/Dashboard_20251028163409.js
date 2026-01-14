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
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemText,
  TextField,
} from "@mui/material";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import HistoryIcon from "@mui/icons-material/History";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import MenuBookIcon from "@mui/icons-material/MenuBook";

const Dashboard = () => {
  const [openBooksPopup, setOpenBooksPopup] = useState(false);
  const [openAddPopup, setOpenAddPopup] = useState(false);

 
  const [books, setBooks] = useState([
    { id: 1, name: "Engineering Mathematics", author: "B.S. Grewal", year: 2014 },
    { id: 2, name: "Thermodynamics", author: "P.K. Nag", year: 2018 },
    { id: 3, name: "Strength of Materials", author: "R.K. Bansal", year: 2017 },
    { id: 4, name: "Digital Electronics", author: "M. Morris Mano", year: 2019 },
    { id: 5, name: "Computer Networks", author: "Andrew S. Tanenbaum", year: 2020 },
  ]);

  const [newBook, setNewBook] = useState({
    name: "",
    author: "",
    year: "",
  });

  // Popup handlers
  const handleBooksPopupOpen = () => setOpenBooksPopup(true);
  const handleBooksPopupClose = () => setOpenBooksPopup(false);

  const handleAddPopupOpen = () => setOpenAddPopup(true);
  const handleAddPopupClose = () => setOpenAddPopup(false);

  // Form change handler
  const handleChange = (e) => {
    setNewBook({ ...newBook, [e.target.name]: e.target.value });
  };

  // Add new book
  const handleAddBook = () => {
    if (!newBook.name || !newBook.author || !newBook.year) {
      alert("Please fill all fields!");
      return;
    }
    const newEntry = { ...newBook, id: books.length + 1 };
    setBooks([...books, newEntry]);
    setNewBook({ name: "", author: "", year: "" });
    setOpenAddPopup(false);
    alert("Book added successfully!");
  };

  // Dashboard cards (same design as before)
  const features = [
    {
      title: "Book Cataloguing",
      icon: <LibraryBooksIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      onClick: handleBooksPopupOpen,
    },
    {
      title: "Issue & Return",
      icon: <AutorenewIcon sx={{ fontSize: 50, color: "#388e3c" }} />,
    },
    {
      title: "Borrowing History",
      icon: <HistoryIcon sx={{ fontSize: 50, color: "#f57c00" }} />,
    },
    {
      title: "Fine Management",
      icon: <MonetizationOnIcon sx={{ fontSize: 50, color: "#7b1fa2" }} />,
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
      <Box  sx={{
        mt: 2,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        alignItems: "center", // center align
      }}>
        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                onClick={feature.onClick}
                sx={{
                  textAlign: "center",
                  p: 2,
                  borderRadius: 3,
                  boxShadow: 3,
                  cursor: "pointer",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: 6,
                  },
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

      {/*Books Info Popup */}
      <Dialog open={openBooksPopup} onClose={handleBooksPopupClose} fullWidth maxWidth="sm">
        <DialogTitle>Available Books</DialogTitle>
        <DialogContent>
          <List>
            {books.map((book) => (
              <ListItem key={book.id}>
                <ListItemText
                  primary={book.name}
                  secondary={`Author: ${book.author} | Year: ${book.year}`}
                />
              </ListItem>
            ))}
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleBooksPopupClose} color="error">
            Close
          </Button>
          <Button variant="contained" onClick={handleAddPopupOpen}>
            Add Book
          </Button>
        </DialogActions>
      </Dialog>

      {/*Add Book Form Popup */}
      <Dialog open={openAddPopup} onClose={handleAddPopupClose} fullWidth maxWidth="sm">
        <DialogTitle>Add New Book</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="Book Name"
              name="name"
              value={newBook.name}
              onChange={handleChange}
               sx={{ width: "40%" }} 
            />
            <TextField
              label="Author"
              name="author"
              value={newBook.author}
              onChange={handleChange}
               sx={{ width: "40%" }} 
            />
            <TextField
              label="Year"
              name="year"
              value={newBook.year}
              onChange={handleChange}
               sx={{ width: "40%" }} 
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleAddPopupClose} color="error">
            Cancel
          </Button>
          <Button variant="contained" onClick={handleAddBook}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Dashboard;
