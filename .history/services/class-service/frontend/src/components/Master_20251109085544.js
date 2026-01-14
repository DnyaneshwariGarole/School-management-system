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
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ScienceIcon from "@mui/icons-material/Science";

import ClassTimetable from "./ClassTimetable";
import Labs from "./Labs";

const Master = () => {
  //states
  const [classes, setClasses] = useState([
    {
      id: 1,
      name: "11th",
      labs: ["Physics Lab", "Chemistry Lab"],
      timetable: [
        { day: "Monday", date: "28/08/2025", subject: "Math", teacher: "Prof. Shinde", time: "9-10AM" },
        { day: "Tuesday", date: "29/08/2025", subject: "Chemistry", teacher: "Prof. Patil", time: "10-11AM" },
        { day: "Wednesday", date: "30/08/2025", subject: "Physics", teacher: "Prof. Gode", time: "11-12AM" },
        { day: "Thursday", date: "31/08/2025", subject: "Biology", teacher: "Ms. Raut", time: "12-1PM" },
        { day: "Friday", date: "01/09/2025", subject: "English", teacher: "Ms. Padol", time: "2-3PM" },
      ],
    },
    {
      id: 2,
      name: "12th",
      labs: ["Computer Lab","Biology Lab"],
      timetable: [
        { day: "Monday", date: "28/08/2025", subject: "Physics", teacher: "Ms. Padol", time: "9-10AM" },
        { day: "Tuesday", date: "29/08/2025", subject: "Maths", teacher: "Ms. Raut", time: "10-11AM" },
        { day: "Wednesday", date: "30/08/2025", subject: "Chemistry", teacher: "Ms. Mirkar", time: "11-12AM" },
        { day: "Thursday", date: "31/08/2025", subject: "English", teacher: "Ms. Deshmane", time: "12-1PM" },
        { day: "Friday", date: "01/09/2025", subject: "Biology", teacher: "Ms. Pawar", time: "2-3PM" },
        { day: "Saturday", date: "02/09/2025", subject: "History", teacher: "Ms. Patil", time: "3-4PM" },
      ],
    },
  ]);

  const [newClass, setNewClass] = useState("");
  const [openAdd, setOpenAdd] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [timetableOpen, setTimetableOpen] = useState(false);
  const [labsOpen, setLabsOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "" });

  //functions
  const handleAddClass = async () => {
    if (!newClass.trim()) return;
    try {
      const response = await fetch("http://localhost:5001/api/classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newClass }),
      });

      if (!response.ok) throw new Error("Failed to add class");
      const savedClass = await response.json();

      const defaultTimetable = [
        { day: "Monday", date: "2025-09-01", subject: "Math", teacher: "Prof. Gode", time: "9-10AM" },
        { day: "Tuesday", date: "2025-09-02", subject: "Science", teacher: "Prof. Patil", time: "10-11AM" },
      ];

      await fetch(`http://localhost:5001/api/timetable/save/${savedClass.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ timetable: defaultTimetable }),
      });

      setClasses([...classes, { ...savedClass, timetable: defaultTimetable, labs: [] }]);
      setSnackbar({ open: true, message: "Class added successfully!" });
      setNewClass("");
      setOpenAdd(false);
    } catch (error) {
      console.error(error);
      setSnackbar({ open: true, message: "Failed to add class" });
    }
  };

  const handleDelete = (id) => {
    setClasses(classes.filter((cls) => cls.id !== id));
    setSnackbar({ open: true, message: "Class deleted!" });
  };

  //JSX
  return (
    <Box p={3} sx={{ maxWidth: 900, margin: "auto" }}>
      <Typography variant="h5" gutterBottom>
        Classes
      </Typography>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={() => setOpenAdd(true)}
        sx={{ mb: 2 }}
      >
        Add Class
      </Button>

      <TableContainer component={Paper} sx={{ maxWidth: "650px", margin: "auto", overflowX: "auto" }}>
        <Table sx={{ minWidth: 640 }} aria-label="classes table">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Class</TableCell>
              <TableCell>Timetable</TableCell>
              <TableCell>Labs</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {classes.map((cls) => (
              <TableRow key={cls.id}>
                <TableCell>{cls.id}</TableCell>
                <TableCell>{cls.name}</TableCell>

                {/* Calendar Icon*/}
                <TableCell>
                  <IconButton
                    color="primary"
                    onClick={() => {
                      setSelectedClass(cls);
                      setTimetableOpen(true);
                    }}
                  >
                    <CalendarMonthIcon />
                  </IconButton>
                </TableCell>

                {/* Labs Icon */}
                <TableCell>
                  <IconButton
                    color="secondary"
                    onClick={() => {
                      setSelectedClass(cls);
                      setLabsOpen(true);
                    }}
                  >
                    <ScienceIcon />
                  </IconButton>
                </TableCell>

                {/* Actions*/}
                <TableCell>
                  <IconButton
                    color="primary"
                    onClick={() => {
                      setSelectedClass(cls);
                      setViewOpen(true);
                    }}
                  >
                    <VisibilityIcon />
                  </IconButton>

                  <IconButton color="error" onClick={() => handleDelete(cls.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add Class*/}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)} sx={{ "& .MuiPaper-root": { width: 300, maxWidth: "100%" } }}>
        <DialogTitle>Add New Class</DialogTitle>
        <DialogContent>
          <Box display="flex" justifyContent="center" width={160} mx="auto">
            <TextField
              label="Class Name"
              value={newClass}
              onChange={(e) => setNewClass(e.target.value)}
              sx={{
                width: 150,
                "& .MuiInputLabel-root": { transform: "translate(10px, 12px) scale(0.99)" },
                "& .MuiInputLabel-shrink": { transform: "translate(14px, -4px) scale(0.75)" },
                "& .MuiInputBase-root": { minHeight: 30 },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Cancel</Button>
          <Button onClick={handleAddClass} variant="contained" color="primary">
            Add
          </Button>
        </DialogActions>
      </Dialog>

      {/* Labs */}
      <Dialog open={labsOpen} onClose={() => setLabsOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{selectedClass ? `Labs for ${selectedClass.name}` : "Class Labs"}</DialogTitle>
        <DialogContent>
          <Labs
            labs={selectedClass?.labs || []}
            setLabs={(newLabs) => {
              setClasses((prev) =>
                prev.map((cls) => (cls.id === selectedClass.id ? { ...cls, labs: newLabs } : cls))
              );
              setSelectedClass((prev) => ({ ...prev, labs: newLabs }));
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Timetable*/}
      <Dialog
        open={timetableOpen}
        onClose={() => setTimetableOpen(false)}
        fullWidth
        maxWidth={false}
        PaperProps={{ sx: { width: 980, overflow: "hidden", p: 2, borderRadius: 4 } }}
      >
        <DialogTitle sx={{ p: 0, mb: 0 }}>
          <Typography variant="h5" color="primary" sx={{ fontWeight: "bold", textAlign: "center", my: 1 }}>
            Timetable for {selectedClass?.name}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <ClassTimetable
            fromMasterPage={true}
            className={selectedClass?.name}
            timetable={selectedClass?.timetable || []}
            setTimetable={(newTT) => {
              setClasses((prev) =>
                prev.map((cls) => (cls.id === selectedClass.id ? { ...cls, timetable: newTT } : cls))
              );
              setSelectedClass((prev) => ({ ...prev, timetable: newTT }));
            }}
          />
        </DialogContent>
        <Box sx={{ display: "flex", justifyContent: "center", mt: 2, mb: 1 }}>
          <Button onClick={() => setTimetableOpen(false)} variant="contained" color="primary">
            Close
          </Button>
        </Box>
      </Dialog>

      {/* View*/}
      <Dialog open={viewOpen} onClose={() => setViewOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ textAlign: "center" }}>
          {selectedClass ? `Details of ${selectedClass.name}` : "Class Details"}
        </DialogTitle>
        <DialogContent>
          {selectedClass && (
            <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Day</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Subject</TableCell>
                    <TableCell>Teacher</TableCell>
                    <TableCell>Time</TableCell>
                    <TableCell>Labs Assigned</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {selectedClass.timetable.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell>{row.day}</TableCell>
                      <TableCell>{row.date || "-"}</TableCell>
                      <TableCell>{row.subject || "-"}</TableCell>
                      <TableCell>{row.teacher || "-"}</TableCell>
                      <TableCell>{row.time || "-"}</TableCell>
                      <TableCell>
                        {selectedClass.labs.length > 0 ? selectedClass.labs.join(", ") : "No Labs Assigned"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center" }}>
          <Button onClick={() => setViewOpen(false)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity="success">{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default Master;
