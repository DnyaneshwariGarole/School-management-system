import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import axios from "axios";

export default function AddTeacher() {
  const [teacher, setTeacher] = useState({
    name: "",
    subject: "",
    qualification: "",
    contact: "",
  });

  const [errors, setErrors] = useState({});
  const [teachers, setTeachers] = useState([
    { id: 1, name: "Mansi", subject: "Math", qualification: "MSc", contact: "9876543210" },
    { id: 2, name: "Achal", subject: "Science", qualification: "BSc", contact: "9123456780" },
    { id: 3, name: "Nikita", subject: "English", qualification: "MA", contact: "9988776655" },
  ]);

  const [viewOpen, setViewOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const handleChange = (e) => {
    setTeacher({ ...teacher, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let temp = {};
    temp.name = teacher.name ? "" : "Name is required.";
    temp.subject = teacher.subject ? "" : "Subject is required.";
    temp.qualification = teacher.qualification ? "" : "Qualification is required.";
    temp.contact = teacher.contact
      ? /^\d{10}$/.test(teacher.contact)
        ? ""
        : "Enter valid 10-digit contact number."
      : "Contact is required.";
    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      //for backend 
      await axios.post("http://localhost:5002/teachers", teacher);

      const newTeacher = { ...teacher, id: Date.now() };
      setTeachers([...teachers, newTeacher]);
      alert("Teacher added successfully!");
      setTeacher({ name: "", subject: "", qualification: "", contact: "" });
    } catch (error) {
      console.error(error);
      alert("Failed to add teacher.");
    }
  };

  const handleView = (row) => {
    setSelectedTeacher(row);
    setViewOpen(true);

  };

  const handleEdit = (row) => {
    setSelectedTeacher(row);
    setEditOpen(true);
  };

  

  const handleEditSave = async () => {
  try {
    // Send update request to backend
    await axios.put(`http://localhost:5002/teachers/${selectedTeacher.id}`, selectedTeacher);

    
    setTeachers(
      teachers.map((t) => (t.id === selectedTeacher.id ? selectedTeacher : t))
    );
    setEditOpen(false);
    alert("Teacher updated successfully!");
  } catch (error) {
    console.error(error);
    alert("Failed to update teacher.");
  }
};


const handleDelete = async (id) => {
  try {
    await axios.delete(`http://localhost:5002/teachers/${id}`);
    setTeachers(teachers.filter((t) => t.id !== id));
    alert("Teacher deleted successfully!");
  } catch (error) {
    console.error(error);
    alert("Failed to delete teacher.");
  }
};

  return (
    <Box display="flex" justifyContent="center" alignItems="flex-start" py={5}>
      <Box
        sx={{
          width: "400px",
          p: 3,
          boxShadow: 3,
          borderRadius: 2,
          bgcolor: "background.paper",
          mr: 4,
        }}
      >
        <Typography variant="h5" gutterBottom textAlign="center">
          Add Teacher
        </Typography>
        <Stack spacing={2} alignItems="center">
          <TextField
            label="Name"
            name="name"
            value={teacher.name}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
            size="small"
            sx={{ width: "100%" }}
            InputProps={{ sx: { height: 38, padding: "0 8px" } }}
          />
          <TextField
            label="Subject"
            name="subject"
            value={teacher.subject}
            onChange={handleChange}
            error={!!errors.subject}
            helperText={errors.subject}
            size="small"
            sx={{ width: "100%" }}
            InputProps={{ sx: { height: 38, padding: "0 8px" } }}
          />
          <TextField
            label="Qualification"
            name="qualification"
            value={teacher.qualification}
            onChange={handleChange}
            error={!!errors.qualification}
            helperText={errors.qualification}
            size="small"
            sx={{ width: "100%" }}
            InputProps={{ sx: { height: 38, padding: "0 8px" } }}
          />
          <TextField
            label="Contact"
            name="contact"
            value={teacher.contact}
            onChange={handleChange}
            error={!!errors.contact}
            helperText={errors.contact}
            size="small"
            sx={{ width: "100%" }}
            InputProps={{ sx: { height: 38, padding: "0 8px" } }}
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            sx={{ width: "50%" }}
          >
            Add Teacher
          </Button>
        </Stack>
      </Box>

      {/* Teacher Table */}
      <Box sx={{ width: "600px",minWidth: 600, overflow: "auto" }}>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell>Qualification</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {teachers.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.subject}</TableCell>
                  <TableCell>{row.qualification}</TableCell>
                  <TableCell>{row.contact}</TableCell>
                  <TableCell>
                    <IconButton onClick={() => handleView(row)} color="primary">
                      <VisibilityIcon style={{ color: "#1976d2" }} />
                    </IconButton>
                    <IconButton onClick={() => handleEdit(row)} color="secondary">
                      <EditIcon />
                    </IconButton>
                    <IconButton onClick={() => handleDelete(row.id)} color="error">
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* View*/}
      <Dialog open={viewOpen} onClose={() => setViewOpen(false)}>
        <DialogTitle>Teacher Details</DialogTitle>
        <DialogContent>
          {selectedTeacher && (
            <Box>
              <Typography><strong>Name:</strong> {selectedTeacher.name}</Typography>
              <Typography><strong>Subject:</strong> {selectedTeacher.subject}</Typography>
              <Typography><strong>Qualification:</strong> {selectedTeacher.qualification}</Typography>
              <Typography><strong>Contact:</strong> {selectedTeacher.contact}</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Edit*/}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)}>
        <DialogTitle>Edit Teacher</DialogTitle>
        <DialogContent>
          {selectedTeacher && (
            <Stack spacing={2} mt={1}>
              <TextField
                label="Name"
                value={selectedTeacher.name}
                onChange={(e) =>
                  setSelectedTeacher({ ...selectedTeacher, name: e.target.value })
                }
                size="small"
              />
              <TextField
                label="Subject"
                value={selectedTeacher.subject}
                onChange={(e) =>
                  setSelectedTeacher({ ...selectedTeacher, subject: e.target.value })
                }
                size="small"
              />
              <TextField
                label="Qualification"
                value={selectedTeacher.qualification}
                onChange={(e) =>
                  setSelectedTeacher({ ...selectedTeacher, qualification: e.target.value })
                }
                size="small"
              />
              <TextField
                label="Contact"
                value={selectedTeacher.contact}
                onChange={(e) =>
                  setSelectedTeacher({ ...selectedTeacher, contact: e.target.value })
                }
                size="small"
              />
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditOpen(false)}>Cancel</Button>
          <Button onClick={handleEditSave} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
