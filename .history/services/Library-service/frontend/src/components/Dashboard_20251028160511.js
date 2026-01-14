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
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";

const LibraryDashboard = () => {
  const [open, setOpen] = useState(false);

  // Sample book data (displayed in popup)
  const books = [
    { id: 1, name: "Rich Dad Poor Dad", author: "Robert Kiyosaki", year: 1997 },
    { id: 2, name: "Atomic Habits", author: "James Clear", year: 2018 },
    { id: 3, name: "Wings of Fire", author: "A.P.J. Abdul Kalam", year: 1999 },
    { id: 4, name: "The Alchemist", author: "Paulo Coelho", year: 1988 },
  ];

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // Dashboard cards
  const cards = [
    {
      title: "Books",
      icon: <LibraryBooksIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      onClick: handleOpen,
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
      {/* Dashboard Title */}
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
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: 6,
                },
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

      {/* Popup Dialog (for Books info) */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>📚 Available Books</DialogTitle>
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
      </Dialog>
    </Box>
  );
};

export default LibraryDashboard;
