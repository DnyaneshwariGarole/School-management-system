import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  IconButton,
  Select,
  Snackbar,
  Alert,
  Checkbox,
} from "@mui/material";
import ScienceIcon from "@mui/icons-material/Science";
import ComputerIcon from "@mui/icons-material/Computer";
import BiotechIcon from "@mui/icons-material/Biotech";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

function convertTo24Hour(date, time12h) {
  const [time, modifier] = time12h.split(" ");
  let [hours, minutes] = time.split(":");

  if (hours === "12") {
    hours = "00";
  }
  if (modifier === "PM") {
    hours = String(parseInt(hours, 10) + 12);
  }

  return `${date} ${hours}:${minutes}:00`;
}

export default function Labs() {
  const [open, setOpen] = useState(false);
  const [addLabOpen, setAddLabOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const [selectedLab, setSelectedLab] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [labToDelete, setLabToDelete] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const [formData, setFormData] = useState({
    studentName: "",
    rollNo: "",
    date: "",
    timeslot: "",
    purpose: "",
  });

  const [newLabData, setNewLabData] = useState({ name: "", details: "" });
  const [editLabData, setEditLabData] = useState({ name: "", details: "" });
  const [errors, setErrors] = useState({});

  const purposes = [
    { value: "Experiment", label: "Experiment" },
    { value: "Project Work", label: "Project Work" },
    { value: "Practice", label: "Practice" },
    { value: "Exam Preparation", label: "Exam Preparation" },
  ];

  const defaultLabs = [
    {
      id: 1,
      name: "Physics Lab",
      details: "Lab 2 - Building A",
      icon: <ScienceIcon sx={{ fontSize: 40, color: "#1976d2" }} />,
      bookings: [],
    },
    {
      id: 2,
      name: "Computer Lab",
      details: "Lab 5 - 2nd Floor",
      icon: <ComputerIcon sx={{ fontSize: 40, color: "#ff7043" }} />,
      bookings: [],
    },
    {
      id: 3,
      name: "Biology Lab",
      details: "Lab 3 - Science Block",
      icon: <BiotechIcon sx={{ fontSize: 40, color: "#66bb6a" }} />,
      bookings: [],
    },
  ];

  const [labs, setLabs] = useState(defaultLabs);

  //handlers
  const handleOpen = (lab) => {
    setSelectedLab(lab);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setFormData({
      studentName: "",
      rollNo: "",
      date: "",
      timeslot: "",
      purpose: "",
    });
    setErrors({});
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNewLabChange = (e) => {
    setNewLabData({ ...newLabData, [e.target.name]: e.target.value });
  };

  const validateBooking = () => {
    let newErrors = {};
    if (!formData.studentName.trim())
      newErrors.studentName = "Student Name is required";
    if (!formData.rollNo.trim()) newErrors.rollNo = "Roll No is required";
    else if (!/^[0-9]+$/.test(formData.rollNo))
      newErrors.rollNo = "Roll No must be numeric";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.timeslot.trim()) newErrors.timeslot = "Timeslot is required";
    if (!formData.purpose) newErrors.purpose = "Purpose is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!selectedLab || !selectedLab.id) return;
    if (!validateBooking()) return;

    try {
      const [startTime, endTime] = formData.timeslot
        .split("-")
        .map((s) => s.trim());
      const from = convertTo24Hour(formData.date, startTime);
      const to = convertTo24Hour(formData.date, endTime);

      const response = await fetch(
        `http://localhost:5001/api/labs/${selectedLab.id}/book`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bookedBy: formData.studentName,
            from,
            to,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        setSnackbarMessage(`Booking failed: ${errorData.error}`);
      } else {
        await response.json();
        setSnackbarMessage("Booking successful!");
      }
    } catch (err) {
      setSnackbarMessage("Booking failed: " + err.message);
    }

    setSnackbarOpen(true);
    handleClose();
  };

  const handleRightAdd = () => setAddLabOpen(true);

  const handleAddLab = () => {
    if (!newLabData.name.trim() || !newLabData.details.trim()) {
      setSnackbarMessage("Both fields are required");
      setSnackbarOpen(true);
      return;
    }
    const icon = newLabData.name.toLowerCase().includes("computer") ? (
      <ComputerIcon sx={{ fontSize: 40, color: "#ff7043" }} />
    ) : newLabData.name.toLowerCase().includes("biology") ? (
      <BiotechIcon sx={{ fontSize: 40, color: "#66bb6a" }} />
    ) : (
      <ScienceIcon sx={{ fontSize: 40, color: "#1976d2" }} />
    );

    const newLab = { id: labs.length + 1, ...newLabData, icon, bookings: [] };
    setLabs([...labs, newLab]);
    setAddLabOpen(false);
    setNewLabData({ name: "", details: "" });
    setSnackbarMessage(`${newLab.name} added successfully!`);
    setSnackbarOpen(true);
  };

  const handleRightEdit = () => {
    if (selectedIndex === null) {
      alert("Select a lab first!");
      return;
    }
    const lab = labs[selectedIndex];
    setEditLabData({ name: lab.name, details: lab.details });
    setEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (!editLabData.name.trim() || !editLabData.details.trim()) {
      alert("Lab name/details cannot be empty");
      return;
    }
    const updated = [...labs];
    updated[selectedIndex] = { ...updated[selectedIndex], ...editLabData };
    setLabs(updated);
    setEditDialogOpen(false);
    setSnackbarMessage(`${editLabData.name} updated successfully!`);
    setSnackbarOpen(true);
  };

  const handleRightDelete = () => {
    if (selectedIndex === null) {
      alert("Select a lab first!");
      return;
    }

    setLabToDelete(labs[selectedIndex].name);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    const updatedLabs = labs.filter((lab) => lab.name !== labToDelete);
    setLabs(updatedLabs);
    setSnackbarMessage(`${labToDelete} deleted successfully!`);
    setSnackbarOpen(true);
    setLabToDelete("");
    setDeleteDialogOpen(false);
    setSelectedIndex(null);
  };

  // JSX
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom color="primary">
        Labs
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Explore available labs
      </Typography>

      {/*cards*/}
      <Box
        sx={{
          p: 3,
          border: "1px solid #ddd",
          borderRadius: 2,
          backgroundColor: "#fafafa",
        }}
      >
        <Grid container spacing={3}>
          {/* Lab*/}
          {labs.map((lab, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Paper
                elevation={4}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 1,
                  position: "relative",
                  cursor: "pointer",
                  border:
                    selectedIndex === index
                      ? "2px solid #1976d2"
                      : "1px solid transparent",
                  boxShadow: selectedIndex === index ? 6 : undefined,
                }}
              >
                {/*Checkbox*/}
                <Checkbox
                  checked={selectedIndex === index}
                  onChange={() =>
                    setSelectedIndex(selectedIndex === index ? null : index)
                  }
                  sx={{ position: "absolute", top: 8, left: 8 }}
                />

                {lab.icon}
                <Typography variant="h6">{lab.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {lab.details}
                </Typography>
                <Button
                  variant="contained"
                  sx={{ mt: 2 }}
                  onClick={() => handleOpen(lab)}
                >
                  Book Lab
                </Button>
              </Paper>
            </Grid>
          ))}

          {/*Labs card*/}
          <Grid item xs={12} sm={6} md={4}>
            <Paper
              elevation={4}
              sx={{
                p: 5,
                borderRadius: 4,
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                height: "135px",
                width: "100px",
                gap: 1,
                position: "relative",
                cursor: "pointer",
              }}
            >
              <Typography variant="h6">Manage labs</Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                <IconButton color="primary" onClick={handleRightAdd}>
                  <AddIcon />
                </IconButton>
                <IconButton color="secondary" onClick={handleRightEdit}>
                  <EditIcon />
                </IconButton>
                <IconButton color="error" onClick={handleRightDelete}>
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/*for Booking*/}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Book {selectedLab?.name}</DialogTitle>
        <DialogContent
          sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 , width: 250,
    "& .MuiInputLabel-root": { transform: "translate(14px, 12px) scale(0.99)" },
    "& .MuiInputLabel-shrink": { transform: "translate(16px, -4px) scale(0.75)" },  
    
    "& .MuiInputBase-root": { minHeight: 40 }}}
        >
          <TextField
            size="small"
            label="Student Name"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            error={!!errors.studentName}
            helperText={errors.studentName}
            
             />

          <TextField
            size="small"
            label="Roll No"
            name="rollNo"
            value={formData.rollNo}
            onChange={handleChange}
            error={!!errors.rollNo}
            helperText={errors.rollNo}
          />
          <TextField
            size="small"
            label="Date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            error={!!errors.date}
            helperText={errors.date}
          />
          <TextField
            select
            label="Timeslot"
            value={formData.timeslot}
            onChange={(e) =>
              setFormData({ ...formData, timeslot: e.target.value })
            }
             sx={{  width: 250,  "& .MuiInputBase-root": { minHeight: 40 }, 
               "& .MuiSelect-select": { padding: "4px 9px" },  }}
          >
            <MenuItem value="9:00AM - 10:00AM">9:00AM - 10:00AM</MenuItem>
            <MenuItem value="10:00AM - 11:00AM">10:00AM - 11:00AM</MenuItem>
             <MenuItem value="11:00AM - 12:00PM">11:00AM - 12:00PM</MenuItem>
              <MenuItem value="12:00PM - 1:00PM">12:00PM - 1:00PM</MenuItem>
          <MenuItem value="2:00PM - 3:00PM">2:00PM - 3:00PM</MenuItem>
             <MenuItem value="3:00PM - 4:00PM">3:00PM - 4:00PM</MenuItem>
          </TextField>
          <TextField
            size="small"
            select
            label="Purpose"
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
            error={!!errors.purpose}
            helperText={errors.purpose}
          >
            {purposes.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add Lab Dialog */}
      <Dialog open={addLabOpen} onClose={() => setAddLabOpen(false)}>
        <DialogTitle>Add New Lab</DialogTitle>
        <DialogContent
          sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1, width: 200,
    "& .MuiInputLabel-root": { transform: "translate(14px, 12px) scale(0.99)" },
    "& .MuiInputLabel-shrink": { transform: "translate(16px, -4px) scale(0.75)" },  
    
    "& .MuiInputBase-root": { minHeight: 35 } }}
        >
          <TextField
            label="Lab Name"
            name="name"
            value={newLabData.name}
            onChange={handleNewLabChange}
          />
          <TextField
            label="Lab Details"
            name="details"
            value={newLabData.details}
            onChange={handleNewLabChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddLabOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddLab}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Lab Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)}>
        <DialogTitle>Edit Lab</DialogTitle>
        <DialogContent
          sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1, width: 250,
    "& .MuiInputLabel-root": { transform: "translate(14px, 12px) scale(0.99)" },
    "& .MuiInputLabel-shrink": { transform: "translate(16px, -4px) scale(0.75)" },  
    
    "& .MuiInputBase-root": { minHeight: 40 } }}
        >
          <TextField
            label="Lab Name"
            value={editLabData.name}
            onChange={(e) =>
              setEditLabData({ ...editLabData, name: e.target.value })
            }
          />
          <TextField
            label="Lab Details"
            value={editLabData.details}
            onChange={(e) =>
              setEditLabData({ ...editLabData, details: e.target.value })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveEdit}> Save </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Lab Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Lab</DialogTitle>
        <DialogContent>
          <Typography>Select the lab to delete:</Typography>
          <Select
            value={labToDelete}
            onChange={(e) => setLabToDelete(e.target.value)}
            size="small"
            sx={{ mt: 2, width: "150px", height: "35px" }}
          >
            {labs.map((lab) => (
              <MenuItem key={lab.name} value={lab.name}>
                {lab.name}
              </MenuItem>
            ))}
          </Select>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={handleDeleteConfirm}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbarMessage.includes("failed") ? "error" : "success"}
          onClose={() => setSnackbarOpen(false)}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
