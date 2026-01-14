import React, { useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

export default function ClassTimetable({ fromMasterPage = false, className = "" }) {
  const [schedule, setSchedule] = useState([
    {
      day: "Monday",
      date: "28/08/2025",
      subject: "Mathematics",
      time: "9:00 AM - 10:00 AM",
      teacher: "Prof. Shinde",
      classroom: "Room 101",
    },
    {
      day: "Tuesday",
      date: "29/08/2025",
      subject: "Chemistry",
      time: "9:00 AM - 10:00 AM",
      teacher: "Ms. Patil",
      classroom: "Room 403",
    },
    {
      day: "Wednesday",
      date: "30/08/2025",
      subject: "English",
      time: "11:30 AM - 12:30 PM",
      teacher: "Ms. Gode",
      classroom: "Room 202",
    },
  ]);

  const [openForm, setOpenForm] = useState(false);
  const [openView, setOpenView] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [formData, setFormData] = useState({
    day: "",
    date: "",
    subject: "",
    time: "",
    teacher: "",
    classroom: "",
  });
  const [errors, setErrors] = useState({});
  const [editIndex, setEditIndex] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [viewData, setViewData] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "" });
  const [isAddMode, setIsAddMode] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.day.trim()) tempErrors.day = "Day is required";
    if (!formData.date.trim()) tempErrors.date = "Date is required";
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.time.trim()) tempErrors.time = "Time is required";
    if (!formData.teacher.trim()) tempErrors.teacher = "Teacher is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      const classId = 1; 
      if (isAddMode) 
        {

        // new entry
        const response = await fetch("http://localhost:5001/api/timetable", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, classId }),
        });

        if (response.ok) {
          const savedRow = await response.json();
          setSchedule([...schedule, savedRow]);
          setSnackbar({ open: true, message: "New timetable entry saved successfully" });
        } else {
          const errText = await response.text();
          console.error("Failed to save:", errText);
          setSnackbar({ open: true, message: "Failed to save entry" });
        }
      } else {
        // Edit existing entry
        const rowId = schedule[editIndex].id;
        const response = await fetch(`http://localhost:5001/api/timetable/${rowId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          const updatedRow = await response.json();
          const updated = [...schedule];
          updated[editIndex] = updatedRow;
          setSchedule(updated);
          setSnackbar({ open: true, message: "Timetable entry updated successfully" });
        } else {
          const errText = await response.text();
          console.error("Failed to update:", errText);
          setSnackbar({ open: true, message: "Failed to update entry" });
        }
      }
    } catch (error) {
      console.error("Error saving timetable:", error);
      setSnackbar({ open: true, message: "Server error while saving" });
    }

    setFormData({ day: "", date: "", subject: "", time: "", teacher: "", classroom: "" });
    setErrors({});
    setOpenForm(false);
    setIsAddMode(false);
  };

  const handleDeleteConfirm = () => {
    const updated = [...schedule];
    updated.splice(deleteIndex, 1);
    setSchedule(updated);
    setSnackbar({ open: true, message: "Timetable entry deleted" });
    setOpenDelete(false);
  };

  return (
    <Box>
      {!fromMasterPage && (
        <>
          <Typography variant="h4" gutterBottom color="primary" sx={{ mt: 8, mb: 2, ml: 4 }}>
            Class Timetable
          </Typography>
          <Typography variant="body1" sx={{ mt: 1, mb: 0.5, ml: 4 }}>
            Here is the weekly timetable for classes...
          </Typography>
        </>
      )}

      <Box sx={{ mb: 1, mr: 4, display: "flex", justifyContent: "flex-end" }}>
        <IconButton
          color="success"
          sx={{ fontSize: 40 }}
          onClick={() => {
            setIsAddMode(true);
            setFormData({ day: "", date: "", subject: "", time: "", teacher: "", classroom: "" });
            setOpenForm(true);
          }}
        >
          <AddIcon sx={{ fontSize: 40 }} />
        </IconButton>
      </Box>

      {/* Table*/}
      <TableContainer
        component={Paper}
        sx={{ borderRadius: 3, maxWidth: 900, ml: 4, mt: fromMasterPage ? 0 : 3, mb: fromMasterPage ? 0 : 3 }}
      >
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#1976d2" }}>
              <TableCell sx={{ color: "#fff", fontWeight: "bold", p: 1 }}>Day</TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold", p: 1 }}>Date</TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold", p: 1 }}>Subject</TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold", p: 1 }}>Time</TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold", p: 1 }}>Teacher</TableCell>
              {!fromMasterPage && <TableCell sx={{ color: "#fff", fontWeight: "bold", p: 1 }}>Actions</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {schedule.map((row, index) => (
              <TableRow key={index}>
                <TableCell sx={{ p: 1 }}>{row.day}</TableCell>
                <TableCell sx={{ p: 1 }}>{row.date}</TableCell>
                <TableCell sx={{ p: 1 }}>{row.subject}</TableCell>
                <TableCell sx={{ p: 1 }}>{row.time}</TableCell>
                <TableCell sx={{ p: 1 }}>{row.teacher}</TableCell>
                {!fromMasterPage && (
                  <TableCell sx={{ p: 1 }}>
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => {
                        setEditIndex(index);
                        setFormData(row);
                        setIsAddMode(false);
                        setOpenForm(true);
                      }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="info"
                      onClick={() => {
                        setViewData(row);
                        setOpenView(true);
                      }}
                    >
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => {
                        setDeleteIndex(index);
                        setOpenDelete(true);
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Form */}
      <Dialog open={openForm} onClose={() => setOpenForm(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3, p: 2, maxWidth: 350 } }}>
        <DialogTitle sx={{ textAlign: "center", fontSize: "1.1rem" }}>
          {isAddMode ? "Add New Timetable Entry" : "Edit Timetable Entry"}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={1} justifyContent="center">
            {["day", "date", "subject", "time", "teacher", "classroom"].map((field, idx) => (
              <Grid item xs={10} key={idx}>
                <TextField
                  label={field.charAt(0).toUpperCase() + field.slice(1)}
                  name={field}
                  type="text"
                  placeholder={field === "time" ? "e.g., 9:00 AM - 10:00 AM" : ""}
                  value={formData[field]}
                  onChange={handleChange}
                  fullWidth
                  margin="dense"
                  size="small"
                  error={!!errors[field]}
                  helperText={errors[field] || ""}
                />
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center" }}>
          <Button onClick={() => setOpenForm(false)} color="error" variant="outlined">
            Cancel
          </Button>
          <Button onClick={handleSave} color="primary" variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* View*/}
      <Dialog open={openView} onClose={() => setOpenView(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3, p: 2, maxWidth: 350 } }}>
        <DialogTitle sx={{ textAlign: "center" }}>View Timetable Entry</DialogTitle>
        <DialogContent>
          {viewData && (
            <Box>
              <Typography>
                <b>Teacher:</b> {viewData.teacher}
              </Typography>
              <Typography>
                <b>Classroom:</b> {viewData.classroom}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center" }}>
          <Button onClick={() => setOpenView(false)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete*/}
      <Dialog open={openDelete} onClose={() => setOpenDelete(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3, p: 2, maxWidth: 350 } }}>
        <DialogTitle sx={{ textAlign: "center" }}>Confirm Delete</DialogTitle>
        <DialogContent>
          {deleteIndex !== null && schedule[deleteIndex] ? (
            <Typography>
              Are you sure you want to delete this row? <br />
              <b>{schedule[deleteIndex].subject}</b> on <b>{schedule[deleteIndex].day}</b>
            </Typography>
          ) : (
            <Typography>Row not found.</Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center" }}>
          <Button onClick={() => setOpenDelete(false)} color="primary">
            Cancel
          </Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

    
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity="success" sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
