import React, { useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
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
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";

const LibraryDashboard = () => {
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

  // --- Popup Open/Close handlers ---
  const handleBooksPopupOpen = () => setOpenBooksPopup(true);
  const handleBooksPopupClose = () => setOpenBooksPopup(false);

  const handleAddPopupOpen = () => setOpenAddPopup(true);
  const handleAddPopupClose = () => setOpenAddPopup(false);

  // --- Handle form input change ---
  const handleChange = (e) => {
    setNewBook({ ...newBook, [e.target.name]: e.target.value });
  };

  // --- Add Book Function ---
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

  // --- Dashboard cards ---
  const cards = [
    {
      title: "Books",
      icon: <LibraryBooksIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      onClick: handleBooksPopupOpen,
    },
    {
      title: "Issue / Return",
      icon: <AssignmentReturnIcon sx={{ fontSize: 50, color: "#388e3c" }} />,
    },
    {
      title: "Students",
      icon: <PeopleIcon sx={{ fontSize: 50, color: "#f57c00" }} />,
    },
    {
      title: "Reports",
      icon: <BarChartIcon sx={{ fontSize: 50, color: "#7b1fa2" }} />,
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      {/* Dashboard Heading */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <LibraryBooksIcon sx={{ fontSize: 40, color: "#1976d2", mr: 1 }} />
        <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          Library Dashboard
        </Typography>
      </Box>

      {/* Cards Section */}
      <Grid container spacing={3}>
        {cards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                cursor: "pointer",
                transition: "0.3s",
                "&:hover": { transform: "scale(1.05)", boxShadow: 6 },
                textAlign: "center",
                p: 2,
              }}
              onClick={card.onClick}
            >
              <CardContent>
                {card.icon}
                <Typography variant="h6" sx={{ mt: 1 }}>
                  {card.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* 📚 Books Info Popup */}
      <Dialog open={openBooksPopup} onClose={handleBooksPopupClose} fullWidth maxWidth="sm">
        <DialogTitle>Available Engineering Books</DialogTitle>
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

      {/* 📝 Add Book Form Popup */}
      <Dialog open={openAddPopup} onClose={handleAddPopupClose} fullWidth maxWidth="sm">
        <DialogTitle>Add New Engineering Book</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="Book Name"
              name="name"
              value={newBook.name}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Author"
              name="author"
              value={newBook.author}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Year"
              name="year"
              value={newBook.year}
              onChange={handleChange}
              fullWidth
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

export default LibraryDashboard;
