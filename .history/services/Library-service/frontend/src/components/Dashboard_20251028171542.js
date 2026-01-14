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
  Divider,
} from "@mui/material";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import HistoryIcon from "@mui/icons-material/History";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import MenuBookIcon from "@mui/icons-material/MenuBook";

import LibraryCharts from "./LibraryCharts";

const Dashboard = () => {
  const [openBooksPopup, setOpenBooksPopup] = useState(false);
  const [openAddPopup, setOpenAddPopup] = useState(false);
  const [openIssuePopup, setOpenIssuePopup] = useState(false);
  const [openHistoryPopup, setOpenHistoryPopup] = useState(false);
  const [openFinePopup, setOpenFinePopup] = useState(false); // ✅ New Fine Management popup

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

  const borrowingHistory = [
    { name: "Mansi", role: "Student", book: "Engineering Mathematics", date: "2025-09-12" },
    { name: "Achal", role: "Student", book: "Thermodynamics", date: "2025-09-15" },
    { name: "Nikita", role: "Student", book: "Digital Electronics", date: "2025-09-18" },
    { name: "Shantanu", role: "Teacher", book: "Strength of Materials", date: "2025-09-20" },
    { name: "Navnath", role: "Teacher", book: "Computer Networks", date: "2025-09-25" },
    { name: "Harsh", role: "Student", book: "Thermodynamics", date: "2025-09-28" },
    { name: "Samyak", role: "Teacher", book: "Engineering Mathematics", date: "2025-09-30" },
    { name: "Divyani", role: "Student", book: "Strength of Materials", date: "2025-10-01" },
    { name: "Divya", role: "Teacher", book: "Digital Electronics", date: "2025-10-03" },
    { name: "Ajay", role: "Student", book: "Computer Networks", date: "2025-10-05" },
  ];

  // Fine Management Data
  const fineDetails = [
    { name: "Mansi", fine: "₹20", daysLate: 4 },
    { name: "Achal", fine: "₹50", daysLate: 10 },
    { name: "Nikita", fine: "₹10", daysLate: 2 },
    { name: "Shantanu", fine: "₹0", daysLate: 0 },
    { name: "Navnath", fine: "₹25", daysLate: 5 },
    { name: "Divya", fine: "₹15", daysLate: 3 },
  ];

  // Popup Handlers
  const handleBooksPopupOpen = () => setOpenBooksPopup(true);
  const handleBooksPopupClose = () => setOpenBooksPopup(false);

  const handleAddPopupOpen = () => setOpenAddPopup(true);
  const handleAddPopupClose = () => setOpenAddPopup(false);

  const handleIssuePopupOpen = () => setOpenIssuePopup(true);
  const handleIssuePopupClose = () => setOpenIssuePopup(false);

  const handleHistoryPopupOpen = () => setOpenHistoryPopup(true);
  const handleHistoryPopupClose = () => setOpenHistoryPopup(false);

  const handleFinePopupOpen = () => setOpenFinePopup(true);
  const handleFinePopupClose = () => setOpenFinePopup(false);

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

  // Dashboard cards
  const features = [
    {
      title: "Book Cataloguing",
      icon: <LibraryBooksIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      onClick: handleBooksPopupOpen,
    },
    {
      title: "Issue & Return",
      icon: <AutorenewIcon sx={{ fontSize: 50, color: "#388e3c" }} />,
      onClick: handleIssuePopupOpen,
    },
    {
      title: "Borrowing History",
      icon: <HistoryIcon sx={{ fontSize: 50, color: "#f57c00" }} />,
      onClick: handleHistoryPopupOpen,
    },
    {
      title: "Fine Management",
      icon: <MonetizationOnIcon sx={{ fontSize: 50, color: "#7b1fa2" }} />,
      onClick: handleFinePopupOpen, // ✅ Added click for Fine popup
    },
  ];

  return (
    <Box sx={{ bgcolor: "#f4f6f8", minHeight: "100vh" }}>
      {/* Top Bar */}
      <AppBar position="static" sx={{ bgcolor: "#1976d2" }}>
        <Toolbar>
          <MenuBookIcon sx={{ mr: 1, fontSize: 28 }} />
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Library Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Dashboard Cards */}
      <Box sx={{ p: 4, alignItems: "center" }}>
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

<LibraryCharts />
      {/* 📚 Books Popup */}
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

      {/* ➕ Add Book Popup */}
      <Dialog open={openAddPopup} onClose={handleAddPopupClose} fullWidth maxWidth="xs">
        <DialogTitle>Add New Book</DialogTitle>
        <DialogContent>
          <Box
            sx={{
              mt: 2,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              alignItems: "center",
            }}
          >
            <TextField
              label="Book Name"
              name="name"
              value={newBook.name}
              onChange={handleChange}
              sx={{ width: "55%" }}
            />
            <TextField
              label="Author"
              name="author"
              value={newBook.author}
              onChange={handleChange}
              sx={{ width: "55%" }}
            />
            <TextField
              label="Year"
              name="year"
              value={newBook.year}
              onChange={handleChange}
              sx={{ width: "55%" }}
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

      {/* 📘 Issue & Return Rules Popup */}
      <Dialog open={openIssuePopup} onClose={handleIssuePopupClose} fullWidth maxWidth="sm">
        <DialogTitle>📘 Issue & Return Rules</DialogTitle>
        <DialogContent>
          <List>
            <ListItem><ListItemText primary="1️⃣ Books must be returned within 15 days of issue." /></ListItem>
            <ListItem><ListItemText primary="2️⃣ Late returns will incur ₹5 fine per day." /></ListItem>
            <ListItem><ListItemText primary="3️⃣ Damaged or lost books must be replaced." /></ListItem>
            <ListItem><ListItemText primary="4️⃣ Students can issue up to 3 books only." /></ListItem>
            <ListItem><ListItemText primary="5️⃣ Teachers can issue books for 30 days." /></ListItem>
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleIssuePopupClose} variant="contained" color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* 🕓 Borrowing History Popup */}
      <Dialog open={openHistoryPopup} onClose={handleHistoryPopupClose} fullWidth maxWidth="sm">
        <DialogTitle>📚 Borrowing History</DialogTitle>
        <DialogContent>
          <List>
            {borrowingHistory.map((entry, index) => (
              <React.Fragment key={index}>
                <ListItem>
                  <ListItemText
                    primary={`${entry.name} (${entry.role})`}
                    secondary={`Book: ${entry.book} | Date: ${entry.date}`}
                  />
                </ListItem>
                <Divider />
              </React.Fragment>
            ))}
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleHistoryPopupClose} variant="contained" color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* 💰 Fine Management Popup */}
      <Dialog open={openFinePopup} onClose={handleFinePopupClose} fullWidth maxWidth="sm">
        <DialogTitle>💰 Fine Management Details</DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Fines are calculated based on the delay in returning books:
          </Typography>
          <List>
            {fineDetails.map((item, index) => (
              <ListItem key={index}>
                <ListItemText
                  primary={`${item.name}`}
                  secondary={`Fine: ${item.fine} | Days Late: ${item.daysLate}`}
                />
              </ListItem>
            ))}
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleFinePopupClose} variant="contained" color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Dashboard;
