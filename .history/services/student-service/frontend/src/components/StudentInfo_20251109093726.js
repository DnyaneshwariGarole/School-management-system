import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";
import AddStudent from "./AddStudent";

export default function StudentInfo() {
  const [students, setStudents] = useState([]);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState([]);


  const [viewOpen, setViewOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [editData, setEditData] = useState({});

  //  Get real backend ID
  const getDbId = (student) =>
    student?.id ?? student?._id ?? student?.student_id ?? student?.studentId ?? null;

  // Fetch students
  const fetchStudents = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/students");
      setStudents(response.data || []);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add student
  const handleAddStudent = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  // Filter visible students
  const visibleStudents = students.filter(
    (s) => s?.name?.trim() !== "" && s?.roll && s?.class_name
  );

  // Handle row select
  const handleSelect = (rowKey) => {
    setSelected((prev) =>
      prev.includes(rowKey) ? prev.filter((k) => k !== rowKey) : [...prev, rowKey]
    );
  };

  // Handle select all
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      const allKeys = visibleStudents.map((s, i) => getDbId(s) ?? `row-${i}`);
      setSelected(allKeys);
    } else {
      setSelected([]);
    }
  };

  const isAllSelected =
    visibleStudents.length > 0 &&
    visibleStudents.every((s, i) => selected.includes(getDbId(s) ?? `row-${i}`));

 
  const handleView = (student) => {
    setCurrentStudent(student);
    setViewOpen(true);
  };


  const handleEdit = (student) => {
    setCurrentStudent(student);
    setEditData({ ...student }); 
    setEditOpen(true);
  };


  const handleCloseEdit = () => {
    setEditOpen(false);
    setEditData(currentStudent || {});
  };

  //Save edit changes
  const handleSaveEdit = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${currentStudent.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editData),
        }
      );
      if (!response.ok) throw new Error("Failed to update student");
      alert("Student updated successfully!");
      setEditOpen(false);
      fetchStudents();
    } catch (error) {
      alert(`Cannot edit: ${error.message}`);
    }
  };

  // Delete 
  const handleDelete = (student) => {
    setCurrentStudent(student);
    setDeleteOpen(true);
  };

  const confirmDelete = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${currentStudent.id}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) throw new Error("Failed to delete student");
      alert("Student deleted successfully!");
      setDeleteOpen(false);
      fetchStudents();
    } catch (error) {
      alert(`Cannot delete: ${error.message}`);
    }
  };

  return (
    <Box p={3}>

  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
    <Typography variant="h6">
      Student Information
    </Typography>
    <Button
      variant="contained"
      color="primary"
      onClick={() => setOpen(true)}
    >
      Add
    </Button>
  </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={selected.length > 0 && selected.length < visibleStudents.length}
                  onChange={handleSelectAll}
                />
              </TableCell>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Roll</TableCell>
              <TableCell>Class</TableCell>
              <TableCell>DOB</TableCell>
              <TableCell>Contact</TableCell>
              <TableCell>Gender</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {visibleStudents.length > 0 ? (
              visibleStudents.map((student, index) => {
                const dbId = getDbId(student);
                const rowKey = dbId ?? `row-${index}`;
                return (
                  <TableRow key={rowKey}>
                    <TableCell padding="checkbox">
                      <Checkbox
                        checked={selected.includes(rowKey)}
                        onChange={() => handleSelect(rowKey)}
                      />
                    </TableCell>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.roll}</TableCell>
                    <TableCell>{student.class_name}</TableCell>
                    <TableCell>
                      {student.dob ? new Date(student.dob).toISOString().split("T")[0] : ""}
                    </TableCell>
                    <TableCell>{student.contact}</TableCell>
                    <TableCell>{student.gender}</TableCell>
                    <TableCell>
                      <IconButton color="primary" onClick={() => handleView(student)}>
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton color="secondary" onClick={() => handleEdit(student)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleDelete(student)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  No students found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/*Add Student*/}
      {open && <AddStudent open={open} onClose={() => setOpen(false)} onAdd={handleAddStudent} />}

      {/* View Student*/}
      <Dialog open={viewOpen} onClose={() => setViewOpen(false)}>
        <DialogTitle>Student Details</DialogTitle>
        <DialogContent dividers>
          {currentStudent && (
            <>
              <Typography><b>Name:</b> {currentStudent.name}</Typography>
              <Typography><b>Roll:</b> {currentStudent.roll}</Typography>
              
             <Typography><b>Email:</b> {currentStudent.email || "abc@gmail.com"}</Typography>
<Typography><b>Address:</b> {currentStudent.address || "Pune"}</Typography>
<Typography><b>Guardian:</b> {currentStudent.guardian || "Ms. Patil"}</Typography>

            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Edit Student*/}
      <Dialog open={editOpen} onClose={handleCloseEdit}>
        <DialogTitle>Edit Student</DialogTitle>
        <DialogContent>
          <Box
            component="form"
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center", 
              gap: 2,
              mt: 1,
            }}
          >
            <TextField
              label="Name"
              value={editData.name}
              onChange={(e) => setEditData({ ...editData, name: e.target.value })}
              size="small" 
              sx={{ width: "280px" }} 
            />
            <TextField
              label="Contact"
              value={editData.contact}
              onChange={(e) => setEditData({ ...editData, contact: e.target.value })}
              size="small"
              sx={{ width: "280px" }}
            />
            <TextField
              label="Email"
              value={editData.email}
              onChange={(e) => setEditData({ ...editData, email: e.target.value })}
              size="small"
              sx={{ width: "280px" }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEdit}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveEdit}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete*/}
      <Dialog open={deleteOpen} onClose={() => setDeleteOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent dividers>
          {currentStudent && (
            <Typography>
              Are you sure you want to delete <b>{currentStudent.name}</b>?
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteOpen(false)}>Cancel</Button>
          <Button onClick={confirmDelete} variant="contained" color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
