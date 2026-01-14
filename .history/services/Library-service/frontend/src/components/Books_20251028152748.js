import React, { useState } from "react";
import {
  Typography,
  Paper,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
} from "@mui/material";

const Books = () => {
  const [open, setOpen] = useState(false);
  const [bookData, setBookData] = useState({
    name: "",
    author: "",
    category: "",
    isbn: "",
    year: "",
  });

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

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
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Book Cataloguing & Categorization
      </Typography>

      <Box sx={{ mb: 2 }}>
        <Typography>
          Add and manage books, authors, and categories here.
        </Typography>
      </Box>

      {/* Add Book Button */}
      <Button variant="contained" color="primary" onClick={handleClickOpen}>
        Add New Book
      </Button>

      {/* Popup Dialog */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Add New Book</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Book Name"
                  name="name"
                  value={bookData.name}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Author"
                  name="author"
                  value={bookData.author}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Category"
                  name="category"
                  value={bookData.category}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="ISBN"
                  name="isbn"
                  value={bookData.isbn}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Year"
                  name="year"
                  value={bookData.year}
                  onChange={handleChange}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="error">
            Cancel
          </Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default Books;
