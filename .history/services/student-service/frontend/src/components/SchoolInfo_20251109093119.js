import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, Button, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Snackbar, Alert
} from "@mui/material";



import { Visibility, Edit, Delete } from "@mui/icons-material";

export default function SchoolInfo() {
  const [schools, setSchools] = useState([]);
  const [viewOpen, setViewOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [newSchool, setNewSchool] = useState({ name: "", type: "", gmail: "", address: "" });
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [errors, setErrors] = useState({});

  // Fetch schools from backend
  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/schools");
        setSchools(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSchools();
  }, []);

  //validation
  const validate = (school) => {
    let temp = {};
    temp.name = school.name ? "" : "Name is required.";
    temp.type = school.type ? "" : "Type is required.";
    temp.gmail = school.gmail
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(school.gmail)
        ? ""
        : "Enter valid email."
      : "Email is required.";
    temp.address = school.address ? "" : "Address is required.";
    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
  };

  //Add school
  const handleAddSchool = async () => {
    if (!validate(newSchool)) return;
    try {
      const res = await axios.post("http://localhost:5000/api/schools", newSchool);
      setSchools([...schools, res.data]);
      setNewSchool({ name: "", type: "", gmail: "", address: "" });
      setAddOpen(false);
      setSnackbar({ open: true, message: "School added successfully!", severity: "success" });
    } catch (err) {
      console.error(err);
      setSnackbar({ open: true, message: "Failed to add school!", severity: "error" });
    }
  };

  //Edit
  const handleEditSave = async () => {
    if (!validate(selectedSchool)) return;
    try {
      const res = await axios.put(`http://localhost:5000/api/schools/${selectedSchool.id}`, selectedSchool);
      setSchools(schools.map((s) => (s.id === res.data.id ? res.data : s)));
      setEditOpen(false);
      setSnackbar({ open: true, message: "Edited successfully!", severity: "success" });
    } catch (err) {
      console.error(err);
      setSnackbar({ open: true, message: "Failed to edit!", severity: "error" });
    }
  };

  //Delete 
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/schools/${id}`);
      setSchools(schools.filter((s) => s.id !== id));
      setSnackbar({ open: true, message: "Deleted successfully!", severity: "success" });
    } catch (err) {
      console.error(err);
      setSnackbar({ open: true, message: "Failed to delete!", severity: "error" });
    }
  };

  //View
  const handleView = (school) => {
    setSelectedSchool(school);
    setViewOpen(true);
  };

  // Edit
  const handleEdit = (school) => {
    setSelectedSchool(school);
    setEditOpen(true);
  };

  return (
    <Box>
      
      <Box display="flex" justifyContent="flex-end" mb={1}>
        <Button variant="contained" color="primary" onClick={() => setAddOpen(true)}>
          Add
        </Button>
      </Box>

      {/* Table*/}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ padding: "1px 12px" }}>Sr.No</TableCell>
              <TableCell sx={{ padding: "1px 1px" }}>School Name</TableCell>
              <TableCell sx={{ padding: "3px 6px" }}>Type</TableCell>
              <TableCell sx={{ padding: "3px 6px" }}>Gmail</TableCell>
              <TableCell sx={{ padding: "6px 1px" }}>Address</TableCell>
              <TableCell sx={{ padding: "6px 10px" }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {schools.map((school, index) => (
              <TableRow key={school.id}>
                <TableCell sx={{ padding: "6px 12px" }}>{index + 1}</TableCell>
                <TableCell sx={{ padding: "3px 6px" }}>{school.name}</TableCell>
                <TableCell sx={{ padding: "3px 6px" }}>{school.type}</TableCell>
                <TableCell sx={{ padding: "3px 6px" }}>{school.gmail}</TableCell>
                <TableCell sx={{ padding: "6px 12px" }}>{school.address}</TableCell>
                <TableCell sx={{ padding: "6px 1px" }}>
                  <IconButton color="primary" onClick={() => handleView(school)}>
                    <Visibility />
                  </IconButton>
                  <IconButton color="secondary" onClick={() => handleEdit(school)}>
                    <Edit />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(school.id)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add*/}
      <Dialog open={addOpen} onClose={() => setAddOpen(false)} PaperProps={{ sx: { width: 400, p: 2, maxWidth: "90%" } }}>
        <DialogTitle>Add School</DialogTitle>
        <DialogContent>
          <Box display="flex" flexDirection="column" gap={2} mt={1} alignItems="center">
            <TextField
              label="School Name"
              value={newSchool.name}
              onChange={(e) => setNewSchool({ ...newSchool, name: e.target.value })}
              size="small"
              error={!!errors.name}
              helperText={errors.name}
            />
            <TextField
              label="Type"
              value={newSchool.type}
              onChange={(e) => setNewSchool({ ...newSchool, type: e.target.value })}
              size="small"
              error={!!errors.type}
              helperText={errors.type}
            />
            <TextField
              label="Gmail"
              value={newSchool.gmail}
              onChange={(e) => setNewSchool({ ...newSchool, gmail: e.target.value })}
              size="small"
              error={!!errors.gmail}
              helperText={errors.gmail}
            />
            <TextField
              label="Address"
              value={newSchool.address}
              onChange={(e) => setNewSchool({ ...newSchool, address: e.target.value })}
              size="small"
              error={!!errors.address}
              helperText={errors.address}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddOpen(false)}>Cancel</Button>
          <Button variant="contained" color="primary" onClick={handleAddSchool}>Add</Button>
        </DialogActions>
      </Dialog>

      {/* Edit*/}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} PaperProps={{ sx: { width: 400, p: 2, maxWidth: "90%" } }}>
        <DialogTitle>Edit School</DialogTitle>
        <DialogContent>
          {selectedSchool && (
            <Box display="flex" flexDirection="column" gap={2} mt={1} alignItems="center">
              <TextField
                label="School Name"
                value={selectedSchool.name}
                onChange={(e) => setSelectedSchool({ ...selectedSchool, name: e.target.value })}
                size="small"
                error={!!errors.name}
                helperText={errors.name}
              />
              <TextField
                label="Type"
                value={selectedSchool.type}
                onChange={(e) => setSelectedSchool({ ...selectedSchool, type: e.target.value })}
                size="small"
                error={!!errors.type}
                helperText={errors.type}
              />
              <TextField
                label="Gmail"
                value={selectedSchool.gmail}
                onChange={(e) => setSelectedSchool({ ...selectedSchool, gmail: e.target.value })}
                size="small"
                error={!!errors.gmail}
                helperText={errors.gmail}
              />
              <TextField
                label="Address"
                value={selectedSchool.address}
                onChange={(e) => setSelectedSchool({ ...selectedSchool, address: e.target.value })}
                size="small"
                error={!!errors.address}
                helperText={errors.address}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditOpen(false)}>Cancel</Button>
          <Button variant="contained" color="primary" onClick={handleEditSave}>Save</Button>
        </DialogActions>
      </Dialog>

      {/* View*/}
      <Dialog open={viewOpen} onClose={() => setViewOpen(false)}>
        <DialogTitle>School Details</DialogTitle>
        <DialogContent>
          {selectedSchool && (
            <Box>
              <p><strong>Name:</strong> {selectedSchool.name}</p>
              <p><strong>Type:</strong> {selectedSchool.type}</p>
              <p><strong>Gmail:</strong> {selectedSchool.gmail}</p>
              <p><strong>Address:</strong> {selectedSchool.address}</p>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

     
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}