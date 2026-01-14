import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
} from "@mui/material";

export default function ChildPerformance({ open, onClose }) {
  const [studentName, setStudentName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    
    const randomAttendance = Math.floor(Math.random() * 21) + 80; 
    const grades = ["A", "B", "C"];
    const randomGrade = grades[Math.floor(Math.random() * grades.length)];
    const remarks =
      randomAttendance > 90
        ? "Excellent performance!"
        : randomAttendance > 85
        ? "Good, but can improve."
        : "Needs to be more regular.";

    setSubmittedData({
      name: studentName,
      roll: rollNo,
      attendance: `${randomAttendance}%`,
      grade: randomGrade,
      performance: randomGrade === "A" ? "Outstanding" : "Satisfactory",
      improvement: remarks,
    });
  };

  const handleClose = () => {
    setSubmittedData(null);
    setStudentName("");
    setRollNo("");
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <DialogTitle>Student Performance</DialogTitle>
      <DialogContent>
        {!submittedData ? (
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ mt: 1, display: "flex", flexDirection: "column", gap: 2, width: 250,alignItems: "center",mx: "auto",
    justifyContent: "center" }}
          >
            <TextField
              label="Student Name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              required
             
             
            />
            <TextField
              label="Roll No"
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value)}
              required
            />
            <Button type="submit" variant="contained">
              Submit
            </Button>
          </Box>
        ) : (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1">
              <strong>Name:</strong> {submittedData.name}
            </Typography>
            <Typography variant="subtitle1">
              <strong>Roll No:</strong> {submittedData.roll}
            </Typography>
            <Typography variant="subtitle1">
              <strong>Attendance:</strong> {submittedData.attendance}
            </Typography>
            <Typography variant="subtitle1">
              <strong>Grade:</strong> {submittedData.grade}
            </Typography>
            <Typography variant="subtitle1">
              <strong>Performance:</strong> {submittedData.performance}
            </Typography>
            <Typography variant="subtitle1" color="error">
              <strong>Improvement:</strong> {submittedData.improvement}
            </Typography>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
